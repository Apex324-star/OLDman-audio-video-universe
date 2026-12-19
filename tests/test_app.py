import unittest
from unittest.mock import patch

from app import app


class ApplicationSmokeTests(unittest.TestCase):
    def setUp(self):
        app.config.update(TESTING=True)
        self.client = app.test_client()

    def test_landing_page_renders(self):
        response = self.client.get("/")
        self.assertEqual(response.status_code, 200)
        self.assertIn(b"OLDman", response.data)

    def test_login_page_renders(self):
        response = self.client.get("/login")
        self.assertEqual(response.status_code, 200)

    def test_post_without_csrf_is_rejected(self):
        response = self.client.post("/login", data={"username": "test", "password": "test"})
        self.assertEqual(response.status_code, 400)

    def test_duplicate_registration_is_handled(self):
        self.client.get("/register")
        with self.client.session_transaction() as session:
            token = session["csrf_token"]
        with patch("routes.auth_routes.create_user", return_value="Username or email already exists."):
            response = self.client.post(
                "/register",
                data={
                    "username": "existing",
                    "email": "existing@example.com",
                    "password": "test-password",
                    "csrf_token": token,
                },
            )
        self.assertEqual(response.status_code, 200)
        self.assertIn(b"Username or email already exists.", response.data)


if __name__ == "__main__":
    unittest.main()
