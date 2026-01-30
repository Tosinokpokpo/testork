# Genial College - Full Stack Setup Guide

## Overview
This guide will help you set up the complete Genial College application with:
- PostgreSQL Database
- NestJS Backend API
- Next.js Frontend
- All connections properly configured

## Prerequisites
- Node.js 18+ and npm
- PostgreSQL 14+ installed and running
- Git

---

## Step 1: PostgreSQL Installation & Setup

### Windows Setup:

1. **Download PostgreSQL**
   - Go to https://www.postgresql.org/download/windows/
   - Download PostgreSQL 16 (latest stable)
   
2. **Install PostgreSQL**
   - Run the installer
   - Set a password for the `postgres` superuser (remember this!)
   - Default port: 5432
   - Keep "Launch Stack Builder at exit?" unchecked

3. **Verify Installation**
   - Open Command Prompt/PowerShell
   - Run: `psql --version`
   - Should show PostgreSQL version

4. **Create Database & User**
   ```powershell
   # Connect to PostgreSQL
   psql -U postgres
   
   # Then run these commands:
   CREATE DATABASE genial_college;
   CREATE USER genialuser WITH PASSWORD 'genialpass';
   ALTER ROLE genialuser SET client_encoding TO 'utf8';
   ALTER ROLE genialuser SET default_transaction_isolation TO 'read committed';
   ALTER ROLE genialuser SET default_transaction_deferrable TO on;
   ALTER ROLE genialuser SET default_transaction_deferrable TO on;
   GRANT ALL PRIVILEGES ON DATABASE genial_college TO genialuser;
   \q
   ```

5. **Verify Database Creation**
   ```powershell
   psql -U genialuser -d genial_college -c "SELECT 1;"
   ```

---

## Step 2: Environment Configuration

✅ **Already Done**: Your `.env` file is configured with:
```
DATABASE_URL="postgresql://genialuser:genialpass@localhost:5432/genial_college"
NEXT_PUBLIC_API_URL="http://localhost:3001/api"
API_PORT=3001
NODE_ENV=development
CORS_ORIGIN="http://localhost:3000"
```

**Note**: If you changed the PostgreSQL password during installation, update `DATABASE_URL` accordingly.

---

## Step 3: Install Dependencies

```powershell
# Root directory
npm install

# This will install dependencies for:
# - apps/web-portal (Frontend)
# - services/api (Backend)
# - libs/shared (Shared libraries)
```

---

## Step 4: Setup Database Schema (Prisma)

```powershell
# Option A: Push schema directly (for development)
npm run db:push

# Option B: Create a migration (recommended for production)
npm run db:migrate

# Generate Prisma Client
npm run db:generate

# Seed initial data (if needed)
npm run db:seed
```

---

## Step 5: Start the Applications

### Terminal 1 - Start Both Services (Recommended)
```powershell
npm run dev
```
This will start:
- Frontend: http://localhost:3000
- Backend API: http://localhost:3001

### Or Start Separately:

**Terminal 1 - Backend API:**
```powershell
npm run dev:api
# Backend will be available at http://localhost:3001
```

**Terminal 2 - Frontend:**
```powershell
npm run dev:web
# Frontend will be available at http://localhost:3000
```

---

## Step 6: Verify Everything Works

### Check Backend is Running:
```powershell
# Should return a 200 response
curl http://localhost:3001/api
```

### Check Frontend Loads:
- Open http://localhost:3000 in your browser
- You should see the Genial College portal

### Check Database Connection:
```powershell
psql -U genialuser -d genial_college -c "\dt"
```
Should show all the Prisma-created tables.

---

## Configuration Details

### Backend (.env in services/api)
The backend uses these key variables from the root `.env`:
- `DATABASE_URL`: PostgreSQL connection string
- `API_PORT`: Port for API server (3001)
- `CORS_ORIGIN`: Frontend URL for CORS (http://localhost:3000)
- `JWT_SECRET`: Secret for JWT tokens
- `NODE_ENV`: Environment (development/production)

### Frontend (uses root .env)
The frontend uses these environment variables:
- `NEXT_PUBLIC_API_URL`: Backend API URL (http://localhost:3001/api)
- `NEXT_PUBLIC_APP_NAME`: Application name

**Note**: Variables prefixed with `NEXT_PUBLIC_` are accessible in the browser.

---

## Troubleshooting

### "ERROR: password authentication failed for user "genialuser""
- **Solution**: Verify the DATABASE_URL in .env matches your PostgreSQL credentials
- Check if PostgreSQL is running: `pg_isready`

### "listen EADDRINUSE :::3001" or ":::3000"
- **Solution**: Port is already in use
  ```powershell
  # Find and kill process on port 3001 (Windows)
  netstat -ano | findstr :3001
  taskkill /PID <PID> /F
  
  # Or change port in .env
  API_PORT=3002
  ```

### "Cannot find module 'next'" or similar
- **Solution**: Run `npm install` from the root directory

### Database tables not created
- **Solution**: Run `npm run db:push` or `npm run db:migrate`

### Frontend can't connect to backend
- **Solution**: 
  1. Verify backend is running on port 3001
  2. Check `NEXT_PUBLIC_API_URL` is correct in .env
  3. Check backend CORS is configured: `CORS_ORIGIN="http://localhost:3000"`

---

## Database Backup & Management

### View Database with Prisma Studio
```powershell
npm run db:studio
# Opens interactive GUI at http://localhost:5555
```

### Backup Database
```powershell
pg_dump -U genialuser -d genial_college > backup.sql
```

### Restore Database
```powershell
psql -U genialuser -d genial_college < backup.sql
```

---

## Docker Setup (Alternative)

To use Docker for the entire stack:
```powershell
docker-compose up --build
```

This will start:
- PostgreSQL on localhost:5432
- Redis on localhost:6379
- Backend API on localhost:3001
- Frontend on localhost:3000

---

## Next Steps

1. ✅ PostgreSQL is set up
2. ✅ Environment variables configured
3. ✅ Run `npm run db:push` to create tables
4. ✅ Run `npm run dev` to start the application
5. Navigate to http://localhost:3000

**Happy coding!** 🚀
