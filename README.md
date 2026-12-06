# Tournament Hub — Final Release

MERN tournament registration application for the COMP229 project.

## Features
- React UI with main navigation
- Express/Node REST API using MVC structure
- MongoDB/Mongoose data models for users, tournaments and registrations
- JWT authentication
- Role-based authorization: user, organizer, admin
- Full CRUD for tournaments
- Full CRUD for users through the admin interface
- Tournament registration and cancellation
- Responsive, visually polished UI
- Production build served by Express

## Requirements
- Node.js 20+
- MongoDB Atlas database

## Setup
1. Run `npm install` in the project root.
2. Run `cd client && npm install`.
3. Copy `.env.example` to `.env`.
4. Set `MONGODB_URI` and `JWT_SECRET`.
5. Run `npm run dev` from the project root.
6. Open `http://localhost:5173`.

## Production
Run `npm run build`, set `NODE_ENV=production`, then run `npm start`. The Express server serves `client/dist`.

## API endpoints
- POST `/api/auth/register`
- POST `/api/auth/login`
- GET `/api/auth/me`
- GET/POST/PUT/DELETE `/api/tournaments`
- GET `/api/tournaments/:id`
- GET/POST/PUT/DELETE `/api/users` (admin)
- GET `/api/registrations/mine`
- POST `/api/registrations/:tournamentId`
- PATCH `/api/registrations/:id/cancel`

## Testing
- Unit test command: `cd client && npm run test:unit`
- End-to-end test command: `cd client && npm run test:e2e`
- The Cypress suite is in `client/cypress/e2e/tournament.cy.js`.
## Local development

From the project root, run:

```bash
npm install
npm run dev
```

The root `dev` script starts both the React Vite client on `http://localhost:5173` and the Express API on `http://localhost:3000`. The client proxies `/api` requests to the Express server. You do not need to run `npm run dev` separately inside `client`.
