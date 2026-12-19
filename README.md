# OLDman Audio/Video Universe

OLDman is a Flask and MySQL community media application for publishing audio/video
content, user profiles, interests, follows, and discovery feeds.

## Requirements

- Python 3.10 or newer
- MySQL 8.x or compatible
- A virtual environment (recommended)

## Setup

```bash
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env
```

On Windows PowerShell, activate with
`.venv\Scripts\Activate.ps1` and copy `.env.example` to `.env`.

Configure the database and Flask values in `.env`. Generate a secret with:

```bash
python -c "import secrets; print(secrets.token_urlsafe(48))"
```

Create/import the database:

```bash
mysql -u <db_user> -p < database/oldman_schema.sql
```

Run the development server:

```bash
python app.py
```

Set `FLASK_DEBUG=false` outside local development and use a production WSGI
server behind HTTPS in deployment. Set `SESSION_COOKIE_SECURE=true` when HTTPS
is enabled.

## Main features

- Registration, login, logout, password hashing, and interests
- Public discovery feed and media player
- Authenticated media uploads with metadata
- Profile and user upload pages
- Database-backed follow/unfollow
- CSRF checks on state-changing POST requests

## Project layout

- `app.py` - application setup
- `routes/` - Flask blueprints
- `db/` - MySQL connection and data helpers
- `templates/` - Jinja templates
- `static/` - CSS, JavaScript, images, and uploads
- `database/oldman_schema.sql` - MySQL schema
