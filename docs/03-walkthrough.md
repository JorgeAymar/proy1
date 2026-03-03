# Project Walkthrough & History

## 1. Static Genesis
Initially, the project was created as a vanilla HTML/CSS/JS "Hello World" application with a premium aesthetic featuring standard DOM manipulations and 3D rotations based on mouse tracking.

## 2. Next.js Migration
To scale the application robustly:
- The system was ported to **Next.js**.
- Interactive `app.js` logic was refactored into modern React Hooks (`useEffect`, `useState`, `useRef`).
- Strict hydration boundaries were maintained using the `"use client"` directive.

## 3. Database Layer Setup
- Configured **Prisma ORM** pointed tightly to **PostgreSQL**.
- An environment file (`.env`) was configured awaiting a final valid `DATABASE_URL` string to perform migrations.

## 4. Playwright Validation
- Implemented robust UI End-to-End tests in `tests/home.spec.ts`.
- Validated state synchronization handling to fix a server-side rendering (SSR) vs. client-side render conflict. Tests reliably execute in Chrome, Safari (WebKit), and Firefox environments automatically.
