# Pastebin Lite

A simple pastebin application built with Next.js and Vercel Postgres.

## Features

- Create text pastes with optional TTL and view limits
- Shareable links to view pastes
- Automatic expiry and view limit enforcement

## Tech Stack

- Frontend: Next.js with React and Tailwind CSS
- Backend: Next.js API routes
- Database: Vercel Postgres

## Local Development

1. Clone the repository
2. Install dependencies: `npm install`
3. Set up environment variables:
   - `DATABASE_URL`: Your Vercel Postgres connection string
   - `NEXT_PUBLIC_BASE_URL`: `http://localhost:3000` for local
4. Create the database table: `npm run db:create-table`
5. Run the development server: `npm run dev`
6. Open [http://localhost:3000](http://localhost:3000)

## Deployment

Deploy to Vercel.

Set the environment variables in Vercel dashboard.

Run the db:create-table command in Vercel functions or manually.

## API

- GET /api/healthz: Health check
- POST /api/pastes: Create a paste
- GET /api/pastes/:id: Fetch a paste
- GET /p/:id: View a paste

For testing with deterministic time, set TEST_MODE=1 and use x-test-now-ms header.