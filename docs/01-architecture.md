# Architecture Overview

## Project Stack
- **Framework:** Next.js 15+ (App Router)
- **Language:** TypeScript / JavaScript
- **Styling:** CSS Variables + Premium UI (Glassmorphism, Dark Mode)
- **Database ORM:** Prisma
- **Database Provider:** PostgreSQL

## System Design
The application is a modern web interface built on React Server Components, though the main interactions are forced to be Client Components (`"use client"`) to guarantee strict DOM hydration stability.

### Directory Structure Structure
- `src/app/page.tsx`: The main landing view. Contains the interactive UI.
- `src/app/globals.css`: Contains CSS variables and base animations.
- `src/app/layout.tsx`: Root layout configuration including Google Fonts implementation.
- `prisma/schema.prisma`: Schema and models modeling for PostgreSQL.
