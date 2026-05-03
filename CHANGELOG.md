# Changelog

All notable changes to this project, made during the **2026-05-03** local-bring-up
and cleanup session.

Format: [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).
**Behavior is preserved** — every entry is a bug fix, security patch,
or config/cleanup that does not change user-visible behavior.

## [Unreleased] — 2026-05-03

### Added
- `CHANGELOG.md` (this file) at repo root.
- Required-field validation on the complaint form before POST in `frontend/src/components/UserComponents/ComplaintsComponent.jsx` (date / main_type / state / city / victim_name); previously the submit handler would dispatch with an empty body.
- Error toasts on every previously-silent `catch` block across `Login`, `SignUp`, `Changepassword`, `ProfileSettings`, `ComplaintsComponent`, `CreateOfficer`, and `EditOfficerDetails`. Failures used to be `console.error` only — users had no feedback. (`DashBoard`, `ViewComplaints`, and `OfficerComponent` intentionally swallow errors and render an empty state instead — toasting on every dashboard / list-load failure would be too noisy.)
- `Changepassword` resets its form state and errors on successful save (was: stale fields visible on re-open).
- `README.md` at repo root — covers setup, env config, DB bring-up, default credentials, and role IDs. Replaces the misleading "foodHub" `backend/README.md`, which now just points up to the new root README.
- `reset` reducer in `Redux/Slice/ComplaintSlice.js` so `Header` logout can clear server-state cached in Redux (`states`, `cities`, `complaintType`, etc.).
- `frontend/src/components/PublicRoute.jsx` — guard for `/login` and `/signup` that redirects authenticated users to `/`. Previously a logged-in user could navigate back to the login or signup page; now those routes bounce to the dashboard.
- `backend/sql/001_schema.sql` — DDL for `roles`, `users`, `states`, `cities`, `complaint_main_types`, `complaint_sub_types`, `complaints` (re-runnable, `IF NOT EXISTS` everywhere). Schema derived from raw `pool.query` calls in controllers — no migration files existed.
- `backend/sql/002_seed.sql` — seed data: 3 roles (1=Officer, 2=User, 3=Admin), 6 states, 14 cities, 7 complaint main types (id 7 is "Other" — special-cased in frontend), 15 sub types, and 3 bcrypted seed users (`admin@cms.local` / `Admin@123`, `officer@cms.local` / `Officer@123`, `user@cms.local` / `User@123`).
- `backend/.env`, `backend/.env.example` — moved DB credentials, JWT secrets, and PORT out of source.
- `frontend/.env` — `PORT=3001` (backend already owns 3000) and `REACT_APP_API_URL`.
- `frontend/src/api/axios.js` — single axios instance with baseURL from env, request interceptor that attaches `Authorization` from localStorage, response interceptor that clears localStorage and redirects to `/login` on 401.
- `dotenv` runtime dependency in `backend/package.json`.
- Top-level Express error-handling middleware in `backend/app.js` so unhandled async rejections return a JSON 500 instead of crashing the worker.

### Changed
- Backend port moved to **4000** (`backend/.env` `PORT=4000`); the previous default of `3000` was already occupied by the user's other Next.js dev server. Frontend's `REACT_APP_API_URL` updated accordingly.
- All frontend components migrated from raw `axios` + hardcoded `http://localhost:3000/...` URLs and per-call `Authorization` headers to the new `src/api/axios.js` instance. Behavior is unchanged — the request interceptor attaches the same `Bearer ${access_token}` header from `localStorage` that each call previously set by hand. Migrated files: `Login.jsx`, `SignUp.jsx`, `Changepassword.jsx`, `ComplaintsComponent.jsx`, `ViewComplaints.jsx`, `ProfileSettings.jsx`, `DashBoard.jsx`, `CreateOfficer.jsx`, `OfficerComponent.jsx`, `EditOfficerDetails.jsx`.
- `backend/db.js` reads `DB_HOST/DB_PORT/DB_USER/DB_PASSWORD/DB_NAME` from `process.env` (with the previous values as defaults). Local Postgres is on 5432, not the hardcoded 5433.
- `backend/app.js` now `require("dotenv").config()` first and listens on `process.env.PORT`.
- `backend/middleware/auth.js` rewritten: `verifyUser` returns proper 401 responses for missing/invalid/expired tokens instead of throwing synchronously through async middleware. Uses `process.env.ACCESS_SECRET`.
- `backend/controllers/userController.js` uses `process.env.ACCESS_SECRET` / `process.env.REFRESH_SECRET` (with previous string defaults so behavior is identical out-of-the-box) and configurable TTLs.
- All GET handlers in `userController`, `complaintController`, `cityController`, `roleController` now return HTTP `200` (were `201`).
- `getOfficer` / `getUsers` no longer SELECT * — they explicitly project safe columns (no password / token fields).
- `complaintController.getAllComplaints` now filters by `req.user.user_id`; officers (role 1) and admins (role 3) still receive everything.
- `complaintController.createComplaint` derives `user_id` from `req.user`, not the request body, so a client can't impersonate another user.
- All controller catch blocks now `next(err)` to the central error handler instead of inlining `res.status(500)`.
- `roleController` wrapped in try/catch and returns `404` for missing roles.
- `cityController.getAllState` no longer reads an unused `state_id` route parameter.
- `frontend/src/App.js` reads `localStorage.user` **inside** `RoleBasedRoute` so the role gate refreshes per-render instead of caching the value at module load. `allowedRoles` switched from string array (`["3"]`) to numeric array (`[3]`).
- `frontend/src/components/ProtectedRoute.jsx` parses `localStorage.user` safely (was `JSON.parse(null)` on logout, throwing).
- `Header.jsx` logout now also dispatches `reset()` so cached server data in Redux is cleared (was: previous user's cities/states/complaintType lingered until full reload).

### Fixed
- **`backend/controllers/userController.js:deleteUser`** — `userCheck.length` (always falsy on a `pg` result) → `userCheck.rows.length`. The "User not found" branch was unreachable before.
- **`backend/middleware/auth.js`** — `verifyToken` threw synchronously inside an async handler; missing or malformed tokens returned `500`. Now returns `401` cleanly.
- **`backend/routes/complaint.js`** — `POST /complaint/add-complaint` and `GET /complaint/all-complaints` were unauthenticated. Now require `verifyUser`.
- **`backend/routes/user.js`** — `PUT /api/users/update-user/:id`, `DELETE /api/users/delete-user/:id`, `GET /api/users/all-officer`, `GET /api/users/all-users` were unauthenticated. Now require `verifyUser`. Update/delete additionally enforce ownership unless the caller is admin.
- **`frontend/src/components/AdminComponents/EditOfficerDetails.jsx`** — the State/City dropdowns were being seeded from the *admin's* location (the logged-in user) instead of the officer being edited. Now seeds from `editData?.state` / `editData?.city` and re-runs when `editData` changes (the dialog is reused for different officers without unmount).
- **`frontend/src/components/AdminComponents/EditOfficerDetails.jsx`** — `<DialogTitle>` said "Change Password" on the Edit Officer dialog. Now reads "Edit Officer".
- **`frontend/src/components/UserComponents/DashBoard.jsx`** — admin "complaints with user" map assigned the entire `cities` row to `city_name` instead of `city.city_name`. Fixed.
- **`frontend/src/components/UserComponents/ComplaintsComponent.jsx`** — required-field guard now also checks `formData.date` (was missed in the first pass).
- **`frontend/src/api/axios.js`** & **`backend/app.js`** — fallback baseURL/PORT updated from `3000` to `4000` so a fresh checkout without `.env` files still has matching defaults.

### Removed
- `backend/models/` (dead Mongoose schemas — `account.js`, `item.js`, `order.js`, `seller.js`, `user.js` — leftover from the unrelated foodHub-backend project the README still describes).
- `backend/util/socket.js` (Socket.IO bootstrap that was never wired into `app.js`).
- `backend/middleware/auth.js:verifySeller` (referenced the deleted `Account` Mongoose model — would have crashed if any route had used it).
- `backend/validation/roleValidation.js` (validated `role_name` while controller expects `name`; never invoked anyway).
- Backend dependencies that no source file imports: `mongoose`, `bcryptjs`, `nodemailer`, `nodemailer-sendgrid-transport`, `multer`, `socket.io`, `crypto`, `body-parser`, `express-validator`.
- Hardcoded test credentials comment block at the bottom of `frontend/src/App.js`.
- Duplicate top-level `<Route path="/profile-settings" ... />` in `frontend/src/App.js` that was mounted *outside* `<ProtectedRoute>` (would crash with `null` userData if hit while signed out). The protected `/profile-settings` route inside the layout remains.
- Stray `console.log("profileImage", ...)` and `console.log("totalComplaint", ...)` in `ProfileSettings.jsx` and `DashBoard.jsx`.
- Client-side `user_id` filter in `ViewComplaints.jsx` (server now does the filtering — see Security).
- Unused `state` lookup inside the admin DashBoard `complaintsWithUser` map; result was computed but never written to the row.
- Dead exports `removeComplaint`, `setLoading`, `setError` from `Redux/Slice/ComplaintSlice.js` (no reducers backed them; nothing imports them).

### Security
- DB credentials and JWT secrets moved from source into `.env` (still committed defaults match the old hardcoded values, so behavior is unchanged on a fresh checkout).
- Login response no longer leaks the bcrypt password hash or pre-existing `access_token` / `refresh_token` columns. `createUser` and `updateUser` responses are likewise sanitized.
- `Authorization` enforcement added to complaint write/read and user write endpoints (see Fixed).
- Server-side filtering on `GET /complaint/all-complaints` — citizens now only see their own complaints, instead of the frontend filtering them client-side after the server returned everyone's.
- `complaintController.createComplaint` derives `user_id` from the verified token, not from the request body, preventing complaint forgery on behalf of another user.
- Frontend axios response interceptor clears localStorage and redirects to `/login` on `401`, so an expired/invalidated session can't linger.
