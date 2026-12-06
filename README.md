# AlgoVision — DSA Learning & Visualization Platform

AlgoVision is an interactive Data Structures and Algorithms learning platform built with Next.js, React and TypeScript. It includes topic lessons, algorithm visualizations, complexity analysis, practice, quizzes, a roadmap and progress tracking.

## Requirements

- Node.js 20.9 or newer
- npm
- PostgreSQL is optional (only needed for server-backed progress sync)

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

Progress is saved in the browser by default. To enable database-backed progress, copy `.env.example` to `.env.local`, set `DATABASE_URL` to a PostgreSQL connection string, then run:

```bash
npm run db:push
```

Never commit `.env.local` or expose database credentials in client-side code.

## Checks

```bash
npm run typecheck
npm run lint
npm run build
```

The algorithm self-test report is available at `/tests`; its JSON endpoint is `GET /api/tests`.

## Deploy to Vercel

1. Push this project to a GitHub repository.
2. In Vercel, choose **Add New → Project** and import that repository.
3. Keep the detected framework as **Next.js**. The default install and build commands (`npm install` and `npm run build`) are configured in `package.json`.
4. Deploy. **No environment variables are required for the app to build and run.** Progress will use browser localStorage.
5. Optional: to enable cross-device/server-backed progress, provision PostgreSQL (for example, Neon or Supabase), add `DATABASE_URL` in the Vercel project's Environment Variables for the relevant environments, then run `npm run db:push` from a trusted local terminal with that production URL. Redeploy if you changed environment variables.
6. Verify the deployment by opening `/api/health`, `/api/tests`, and the main application page.

For CLI deployment:

```bash
npx vercel
npx vercel --prod
```

## GitHub upload

If the repository already exists, extract this ZIP into the repository working directory, review the changes, then commit and push:

```bash
git add .
git commit -m "Fix AlgoVision deployment configuration"
git push
```

## Project structure

- `src/app/` — Next.js routes and API endpoints
- `src/components/` — layout, learning and visualization UI
- `src/data/` — curriculum and language reference content
- `src/lib/algorithms/` — algorithm implementations
- `src/lib/tests/` — algorithm self-tests
- `src/db/` — optional PostgreSQL persistence using Drizzle ORM

## Persistence behavior

The browser's localStorage is the default progress store. When `DATABASE_URL` is configured, API routes also attempt to read and write progress to PostgreSQL. If the database is not configured or is unavailable, the app remains usable with local progress.
