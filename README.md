# Next.js JWT Authentication

A complete, lightweight authentication system built with Next.js App Router, `jose` JWTs, `HttpOnly` cookies, and route-protecting middleware.

## Features

- **Sign Up (`/signup`)** & **Log In (`/login`)** pages
- **Client & Server Validation**: required fields, valid email format, minimum 8-character password, and clear inline/form error messages
- **JWT Authentication**: HS256 tokens signed with `jose` and stored in `HttpOnly`, `SameSite=Lax` cookies
- **Protected Dashboard (`/dashboard`)**: guarded by `src/middleware.ts` and server-side JWT verification
- **Logout**: `POST /api/auth/logout` clears the auth cookie and redirects to `/login`

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```
2. Configure environment variables (`.env.local` is included for local dev):
   ```env
   JWT_SECRET=your-strong-random-secret
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```
4. Open [http://localhost:3000](http://localhost:3000).

## Testing the Flow

1. Visit `/dashboard` while logged out — you should be redirected to `/login?redirect=/dashboard`.
2. Visit `/signup`, test validation errors (invalid email, short password), then register a new account.
3. Confirm you are redirected to `/dashboard` and see your user details.
4. Click **Log Out** and confirm you are redirected to `/login`.
5. Visit `/dashboard` again — confirm access is blocked and you are redirected to `/login`.
6. Log back in on `/login` with your registered credentials.

## Deploying

Push this repository to GitHub and import it into Vercel (set `JWT_SECRET` in your Vercel project environment variables).
