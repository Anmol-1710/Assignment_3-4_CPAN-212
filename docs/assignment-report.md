# ResearchHub Assignment Report

## 1. System Architecture

ResearchHub uses a client-server architecture:

- Angular frontend handles views, route protection, and authenticated API calls.
- Express backend exposes REST APIs for authentication, projects, and artifacts.
- MongoDB persists users, projects, and artifacts.
- Sessions are stored server-side and referenced by an HTTP-only cookie in the browser.

## 2. Authentication Workflow

1. A user registers with `username`, `email`, and `password`.
2. The backend validates uniqueness and hashes the password with `bcrypt`.
3. A registered user logs in through `/api/login`.
4. The backend verifies credentials and creates a session.
5. The session stores the authenticated user ID and creation timestamp.
6. The browser receives only the session identifier cookie.
7. Protected API calls reuse the cookie with `withCredentials: true`.

## 3. Authorization Design

- `requireAuth` blocks unauthenticated access with `401 Unauthorized`.
- Owner checks block cross-user modifications with `403 Forbidden`.
- Project updates/deletes are limited to the project owner.
- Artifact updates/deletes are limited to the artifact owner.
- Artifact creation is allowed only inside projects owned by the current user.

## 4. Session and Cookie Handling

- `express-session` manages the server-side session.
- Cookie settings:
  - `httpOnly: true`
  - `maxAge`: configured to 24 hours
  - `sameSite: 'lax'`
  - `path: '/'`
- The cookie contains only the session ID.
- Logout destroys the server session and clears the cookie.

## 5. Testing Coverage

Covered scenarios:

- successful registration
- duplicate account rejection
- successful login
- failed login attempt
- protected route access without login
- protected route access after login
- project create/read/update/delete
- artifact create/read/update/delete
- unauthorized ownership modification rejection

## 6. Group Work Contribution

The following contribution plan documents team participation by module and file ownership.

| Student | Responsibility |
| --- | --- |
| Anmol Kashyap | Authentication and session management: `backend/controllers/authController.js`, `backend/models/userModel.js`, `backend/routes/authRoutes.js`, session configuration in `backend/app.js` |
| Peter Morgante | Authentication and authorization middleware: `backend/middleware/authenticationMiddleware.js`, `backend/middleware/authorizationMiddleware.js` |
| Serena Nina Omondi | Project and artifact backend APIs: `backend/controllers/projectController.js`, `backend/models/projectModel.js`, `backend/routes/projectRoutes.js`, `backend/controllers/artifactController.js`, `backend/models/artifactModel.js`, `backend/routes/artifactRoutes.js` |
| Seher Ugurlu | Angular frontend, authentication state, route protection, pages, and integration: `frontend/src/app/services/`, `frontend/src/app/guards/auth.guard.ts`, `frontend/src/app/interceptors/auth.interceptor.ts`, `frontend/src/app/app.routes.ts`, `frontend/src/app/pages/`, `frontend/src/app/app.component.ts` |

Shared team responsibilities:

- all members participated in testing, debugging, documentation review, and submission preparation
- screenshot collection and final repository review were completed collaboratively
