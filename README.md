# AlgoVision — Complete DSA Learning & Visualization Platform

A full-stack educational web app that turns the entire Data Structures & Algorithms syllabus into
interactive, step-by-step animations, with pseudocode, real code, complexity analysis, practice
problems, quizzes and progress tracking.

Built with **Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS v4 · Drizzle ORM · PostgreSQL**.

## Run locally

```bash
npm install                 # install dependencies
cp .env.example .env        # if needed: DATABASE_URL=postgresql://user:pass@127.0.0.1:5432/app_db
npx drizzle-kit push        # create the learning_progress table
npm run dev                 # http://localhost:3000
```

Production:

```bash
npm run build
npm run start
```

Quality checks:

```bash
npx next typegen            # route type generation
npx tsc --noEmit            # type safety
npm run build               # production build
npm run lint                # eslint
```

Algorithm self-tests (unit tests for every implementation) run inside the app:

- UI: `/tests`
- JSON: `GET /api/tests`

They assert sorting correctness (empty / single / duplicate / negative inputs), exact traversal
orders, shortest-path distances, DP recurrences, backtracking counts, greedy results, and that all
101 algorithms survive empty/invalid input.

## Deploy to GitHub

```bash
git init
git add .
git commit -m "AlgoVision: complete DSA learning & visualization platform"
git branch -M main
git remote add origin https://github.com/<your-user>/algovision.git
git push -u origin main
```

## Deploy to Vercel

1. Push the repository to GitHub (above).
2. Go to <https://vercel.com/new> and import the repository (framework is auto-detected as Next.js).
3. Add the environment variable `DATABASE_URL` pointing at a managed Postgres instance
   (Vercel Postgres, Neon, Supabase, Railway…). Keep the connection string secret — it is read
   only on the server in `src/db/index.ts`.
4. Deploy. Then apply the schema once from your machine against the production database:
   `DATABASE_URL="<prod-url>" npx drizzle-kit push`.
5. Verify `/api/health` returns `{ "ok": true }` and `/api/tests` reports 12/12 passing.

CLI alternative:

```bash
npm i -g vercel
vercel            # preview
vercel --prod     # production
```

## Architecture

```
src/
├── app/
│   ├── layout.tsx                 # shell: sidebar + header + global search
│   ├── page.tsx                   # landing page
│   ├── dashboard/                 # learning cockpit (progress, continue, module stats)
│   ├── roadmap/                   # phased DSA roadmap
│   ├── learn/[module]/            # module index
│   ├── learn/[module]/[topic]/    # full topic learning page
│   ├── visualizer/                # algorithm visualizer + category picker
│   ├── complexity/                # complexity analyzer (curves + measured counts)
│   ├── playground/                # code playground (C/C++/Python + real execution)
│   ├── practice/                  # filterable practice problems
│   ├── quiz/                      # topic quizzes + mixed drill
│   ├── progress/                  # progress dashboard
│   ├── tests/                     # algorithm self-test report
│   └── api/{health,progress,tests}/
├── components/
│   ├── layout/Shell.tsx           # navigation, collapsible modules, global search
│   ├── viz/renderers.tsx          # array / list / stack / queue / hash / tree / graph / table / call stack renderers
│   ├── viz/Player.tsx             # universal playback controls + input panel + graph editor
│   ├── learn/TopicLearn.tsx       # topic page composition
│   ├── learn/Quiz.tsx             # quiz + practice components
│   └── ComplexityChart.tsx        # interactive growth curves
├── data/
│   ├── types.ts                   # curriculum types
│   ├── curriculum-a/b/c/d.ts      # 69 topics of learning content
│   ├── curriculum.ts              # registry + search + roadmap helpers
│   └── code.ts                    # C / C++ / Python reference library
├── lib/
│   ├── viz/types.ts               # Step / VizState / event model (the engine contract)
│   ├── algorithms/*.ts            # 101 algorithm implementations emitting steps
│   ├── tests/suite.ts             # unit tests for the algorithms
│   └── progress.ts                # localStorage + DB-backed progress hook
└── db/{index.ts,schema.ts}        # Drizzle + PostgreSQL
```

### The visualization engine

Algorithms never touch the DOM. Each one runs once and records an **immutable snapshot** for every
event (`compare`, `swap`, `insert`, `delete`, `visit`, `traverse`, `pointer`, `update`, `push`,
`pop`, `sorted`, `return`, `decision`, `reject`, `accept`). Playback only indexes into that array,
which is why start / pause / resume / reset / previous / next / scrub / speed work identically for
sorting bars, linked-list pointers, hash buckets, DP tables, recursion trees and graph traversals —
and why there are no animation race conditions.

### Honesty about execution

The playground executes AlgoVision's own TypeScript implementations in the browser (real output,
real operation counters). C, C++ and Python listings are clearly labelled **reference source** —
the app never fabricates compiler output.
