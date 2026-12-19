import os
import secrets

from dotenv import load_dotenv
from flask import Flask, request, session
from routes.auth_routes import auth_bp
from routes.content_routes import content_bp

app = Flask(__name__)
load_dotenv()

app.secret_key = os.getenv("FLASK_SECRET_KEY") or "development-only-change-me"
app.config.update(
    SESSION_COOKIE_HTTPONLY=True,
    SESSION_COOKIE_SAMESITE="Lax",
    SESSION_COOKIE_SECURE=os.getenv("SESSION_COOKIE_SECURE", "false").lower() == "true",
    MAX_CONTENT_LENGTH=int(os.getenv("MAX_UPLOAD_BYTES", "335544320")),
)

@app.before_request
def validate_csrf():
    if request.method == "POST" and request.endpoint != "static":
        submitted = request.form.get("csrf_token")
        expected = session.get("csrf_token")
        if not expected or not submitted or not secrets.compare_digest(submitted, expected):
            return "Invalid or missing CSRF token.", 400

@app.context_processor
def csrf_context():
    if "csrf_token" not in session:
        session["csrf_token"] = secrets.token_urlsafe(32)
    return {"csrf_token": session["csrf_token"]}

# Register Blueprints
app.register_blueprint(auth_bp)
app.register_blueprint(content_bp)

if __name__ == "__main__":
    app.run(debug=os.getenv("FLASK_DEBUG", "false").lower() == "true")