@echo off
REM Genial College - Full Stack Setup Script for Windows

echo.
echo ========================================
echo Genial College - Setup Script
echo ========================================
echo.

echo Step 1: Checking if PostgreSQL is running...
psql -U postgres -c "SELECT 1" >nul 2>&1
if errorlevel 1 (
    echo ERROR: PostgreSQL is not running or credentials are wrong.
    echo.
    echo Please ensure:
    echo 1. PostgreSQL is installed on your system
    echo 2. PostgreSQL service is running
    echo 3. The postgres user password is correct
    echo.
    echo Run the following to create the database:
    echo psql -U postgres
    echo.
    echo Then paste these commands:
    echo CREATE DATABASE genial_college;
    echo CREATE USER genialuser WITH PASSWORD 'genialpass';
    echo ALTER ROLE genialuser SET client_encoding TO 'utf8';
    echo GRANT ALL PRIVILEGES ON DATABASE genial_college TO genialuser;
    echo \q
    echo.
    pause
    exit /b 1
)
echo ✓ PostgreSQL is running

echo.
echo Step 2: Installing dependencies...
call npm install
if errorlevel 1 (
    echo ERROR: Failed to install dependencies
    pause
    exit /b 1
)
echo ✓ Dependencies installed

echo.
echo Step 3: Setting up database schema...
call npm run db:push
if errorlevel 1 (
    echo ERROR: Failed to set up database schema
    echo.
    echo Try running: npm run db:push
    echo.
    pause
    exit /b 1
)
echo ✓ Database schema created

echo.
echo ========================================
echo Setup Complete!
echo ========================================
echo.
echo Your application is ready to start!
echo.
echo To start the full stack, run:
echo   npm run dev
echo.
echo Or start separately:
echo   Terminal 1: npm run dev:api   (Backend on port 3001)
echo   Terminal 2: npm run dev:web   (Frontend on port 3000)
echo.
echo Application URLs:
echo   Frontend: http://localhost:3000
echo   Backend:  http://localhost:3001
echo   API:      http://localhost:3001/api
echo.
echo To view the database with Prisma Studio:
echo   npm run db:studio
echo.
echo ========================================
echo.
pause
