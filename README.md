# BSIT Basic Auth — Three-role RBAC

A classroom demonstration of role-based login using HTML and JavaScript, based on the provided BSIT-BASIC-AUTH template.

## Run
Open the project folder with VS Code and serve it using Live Server, or run `python -m http.server 8000` inside the folder and visit `http://localhost:8000`.

## Demo accounts

| Username | Password | Role |
|---|---|---|
| admin | admin123 | Admin |
| staff | staff123 | Staff |
| user | user123 | User |

Each account redirects to its own dashboard. Unauthorized dashboard visits redirect to the login page or the signed-in user's dashboard. Logout clears the session.

This is a client-side educational demonstration, not secure production authentication. Passwords and session data are accessible to the browser. Production RBAC requires server-side authorization.
