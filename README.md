# ResearchHub

ResearchHub is a secure full-stack web application built for the Modern Web Technologies assignment on authentication and authorization.

## Technology Stack

- Node.js
- Express.js
- MongoDB with Mongoose
- Sessions and cookies via `express-session`
- Angular with TypeScript

## Project Structure

```text
.
├── backend
├── frontend
└── docs
```

## Features

- User registration with bcrypt password hashing
- Session-based authentication using secure cookies
- Authorization middleware for protected resources
- Project CRUD restricted to project owners
- Artifact CRUD restricted to artifact owners
- Angular frontend with route guards and session-aware navigation
- Backend integration tests covering authentication, authorization, and CRUD workflows

## Group Contribution

### Team Members

- Anmol Kashyap
- Peter Morgante
- Serena Nina Omondi
- Seher Ugurlu

### Responsibility Distribution

| Student | Responsibility |
| --- | --- |
| Anmol Kashyap | Authentication and session management: `backend/controllers/authController.js`, `backend/models/userModel.js`, `backend/routes/authRoutes.js`, session configuration in `backend/app.js` |
| Peter Morgante | Authentication and authorization middleware: `backend/middleware/authenticationMiddleware.js`, `backend/middleware/authorizationMiddleware.js` |
| Serena Nina Omondi | Project and artifact backend APIs: `backend/controllers/projectController.js`, `backend/models/projectModel.js`, `backend/routes/projectRoutes.js`, `backend/controllers/artifactController.js`, `backend/models/artifactModel.js`, `backend/routes/artifactRoutes.js` |
| Seher Ugurlu | Angular frontend, authentication state, route protection, pages, and integration: `frontend/src/app/services/`, `frontend/src/app/guards/auth.guard.ts`, `frontend/src/app/interceptors/auth.interceptor.ts`, `frontend/src/app/app.routes.ts`, `frontend/src/app/pages/`, `frontend/src/app/app.component.ts` |

### Shared Contribution

- All team members participated in testing, debugging, documentation review, and final submission preparation.
- Screenshot collection and final GitHub repository review were completed collaboratively.

## Backend Setup

```bash
cd backend
npm install
cp .env.example .env
npm run dev
```

## Frontend Setup

```bash
cd frontend
npm install
npm start
```

## Testing

```bash
cd backend
npm test
```
