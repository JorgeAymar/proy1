# Proy1 - Hello World Next.js Application

A modern, premium "Hello World" boilerplate application built with Next.js (App Router), styled with custom CSS variables and glassmorphism, and integrated with Prisma ORM for PostgreSQL.

## Features
- **Next.js 15+** (App Router)
- **Prisma ORM** configured for PostgreSQL
- **Premium UI**: Glassmorphism, CSS 3D parallax effects, Dark Mode.
- **End-to-End QA**: Fully covered by Playwright test suites.
- **Dockerized Ready**: Included `Dockerfile` and `docker-compose.yml` for rapid VPS deployment.

---

## 🚀 Deployment to VPS using Docker

This application is ready to be deployed to any Virtual Private Server (VPS) via Docker and Docker Compose. This stack will automatically provision your Next.js application alongside an integrated PostgreSQL database.

### Prerequisites

You need the following installed on your VPS:
- [Docker](https://docs.docker.com/get-docker/)
- [Docker Compose](https://docs.docker.com/compose/install/)
- Git

### Deployment Steps

1. **Clone the repository on your VPS:**
   ```bash
   git clone https://github.com/JorgeAymar/proy1.git
   cd proy1
   ```

2. **Configure Environment Variables:**
   Copy the `.env` template or create a new `.env` file in the root directory:
   ```bash
   touch .env
   ```
   *Edit `.env` inside your VPS to configure your database credentials:*
   ```ini
   POSTGRES_USER=your_db_username
   POSTGRES_PASSWORD=your_secure_password
   POSTGRES_DB=proy1_db
   
   # Let the docker-compose reference the service name "db" automatically
   DATABASE_URL=postgresql://your_db_username:your_secure_password@db:5432/proy1_db?schema=public
   ```

3. **Enable Next.js Standalone Build (Required)**
   Ensure your `next.config.ts` has the standalone output enabled. The file should look like this:
   ```typescript
   import type { NextConfig } from "next";

   const nextConfig: NextConfig = {
     output: 'standalone', // ← Required for Docker builds!
   };

   export default nextConfig;
   ```

4. **Build and Run the Containers:**
   Launch the stack in detached mode using docker-compose:
   ```bash
   docker-compose up -d --build
   ```
   > **Note:** The `web` container will wait for the `db` container to be marked as healthy before starting.

5. **Perform Database Migrations (Optional but Recommended):**
   If you have created models in your `prisma/schema.prisma` file, you need to push them to your newly created PostgreSQL container:
   ```bash
   docker-compose exec web npx prisma db push
   ```

6. **Verify the Deployment:**
   The application should now be accessible publicly using your VPS IP address or mapped domain over port 3000.
   ```
   http://YOUR_VPS_IP:3000
   ```

### Managing the Application

- **View Logs:** `docker-compose logs -f`
- **Stop Application:** `docker-compose down`
- **Restart Application:** `docker-compose restart`

---

## 💻 Local Development

1. Clone the repository locally.
2. Install dependencies: `npm install`
3. Configure your local `.env` with your `DATABASE_URL`.
4. Run locally: `npm run dev`
5. Visit `http://localhost:3000`

## 🧪 Running QA Tests
Playwright tests are configured to validate page rendering and state changes. Ensure your app is running locally, then:
```bash
npm run test:e2e
```
