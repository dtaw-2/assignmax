# AssignMax (Milestone 3)

This project is derived from the assignment tracker created by Ryan Sobocienski and Danielle Forth. AssignMax adds a relational SQLite database, user registration and login, and protected assignment CRUD while preserving the inherited assignment API fields. Folder and visibility models are present in the schema; their full user interfaces are outside this milestone's tested scope.

## Setup

From the project root:

```powershell
cd server
npm ci
Copy-Item .env.example .env
```

If `.env` already exists, keep it rather than overwriting it. Set `JWT_SECRET` to a long random secret in `.env`, keep the local `DATABASE_URL`, then run:

```powershell
npx prisma generate --config prisma7.config.ts
npx prisma migrate deploy --config prisma7.config.ts
npm start
```

The API normally listens at `http://localhost:3001`. Open a second terminal in `client`, run `npm ci` (or `npm install` if no lockfile exists), then `npm run dev`. Authentication UI integration may need further work depending on the inherited frontend; the API can be tested directly. Register with `POST /auth/register` (username, email, password), then log in with `POST /auth/login` (username, password). Send the returned token as `Authorization: Bearer <token>` to `/api/assignments`. The server also sets an HttpOnly cookie. The `/api/register`, `/api/login`, `/api/auth/register` and `/api/auth/login` aliases are available.

## Database setup and reset

Prisma 7 migrations are the source of truth. `schema.sql` mirrors the checked-in initial migration. The database reset script is intentionally destructive and only accepts recognized local database URLs. Back up data before running:

```powershell
npm run db:reset -- --confirm
```

For automated testing, run `npm test` from `server`. The tests use a separate `test.db`, apply migrations there, and check CRUD, authentication, ownership and a real server restart. Generated Prisma code can be rebuilt with `npx prisma generate --config prisma7.config.ts`.

## Database rationale

The relational database was added because the original assignment tracker kept its assignments in an array. Whenever the server restarted, the data was lost. SQLite allows the information to be stored permanently in a local file without having to install and maintain a separate database server. We chose Prisma 7 with the SQLite adapter because it matches the database tools covered in Module 4 and still allows us to execute parameterized SQL through our rows() and run() functions.

The users table is the main table for authentication. Each assignment has a user_id foreign key that connects it to a user. One user can have many assignments, but each assignment has one owner. This makes it possible to filter assignments by the signed-in user and prevent another user from modifying or deleting them. The schema also includes folders and folder_items for organizing assignments. The current unique constraints on folder_items limit each folder and assignment to one link, so supporting multiple items per folder would require changing those constraints.

A concrete trade-off is that SQLite is easy to set up and appropriate for a student assignment tracker, but it has more limited concurrent write capacity than a database server such as PostgreSQL. Another trade-off is that the new database uses title, class and status while the inherited frontend expects name, course and completed. Instead of rewriting the entire frontend, the data layer translates between these fields. This preserves the existing interface, although it currently exposes only the completed and not-completed states rather than the full status model.

## Security (Option A: JWT)

Passwords are hashed with bcrypt. The JWT signing secret is loaded from `.env`, which is ignored by Git. All five assignment CRUD routes require JWT verification. A missing, invalid or expired token receives 401. An authenticated user trying to access another user's assignment receives 403. SQL uses fixed query text and bound parameters, not concatenated user inputs.

Tokens expire after seven days, matching the original team's strategy of reducing repeated logins. The server verifies expiration and signature for every protected request. The cookie uses HttpOnly and SameSite=Lax and is marked Secure in production. Logout removes the cookie; a previously copied bearer token remains valid until expiration. Shorter token lifetime, token revocation and a complete CSRF strategy would be appropriate for a production deployment. This milestone does not claim that the app is production-ready.
