# Genial College - Full Stack Setup Script for PowerShell
# Run as: powershell -ExecutionPolicy Bypass -File setup.ps1

Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Genial College - Setup Script" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Step 1: Check PostgreSQL
Write-Host "Step 1: Checking if PostgreSQL is running..." -ForegroundColor Yellow
try {
    $pgReady = & psql -U postgres -c "SELECT 1" 2>$null
    Write-Host "✓ PostgreSQL is running" -ForegroundColor Green
} catch {
    Write-Host "ERROR: PostgreSQL is not running or credentials are wrong." -ForegroundColor Red
    Write-Host ""
    Write-Host "Please ensure:" -ForegroundColor Yellow
    Write-Host "1. PostgreSQL is installed on your system"
    Write-Host "2. PostgreSQL service is running"
    Write-Host "3. The postgres user password is correct"
    Write-Host ""
    Write-Host "Run the following to create the database:" -ForegroundColor Yellow
    Write-Host "psql -U postgres"
    Write-Host ""
    Write-Host "Then paste these commands:" -ForegroundColor Yellow
    Write-Host "CREATE DATABASE genial_college;"
    Write-Host "CREATE USER genialuser WITH PASSWORD 'genialpass';"
    Write-Host "ALTER ROLE genialuser SET client_encoding TO 'utf8';"
    Write-Host "GRANT ALL PRIVILEGES ON DATABASE genial_college TO genialuser;"
    Write-Host "\q"
    Write-Host ""
    Read-Host "Press Enter to exit"
    exit 1
}

# Step 2: Install dependencies
Write-Host ""
Write-Host "Step 2: Installing dependencies..." -ForegroundColor Yellow
npm install
if ($LASTEXITCODE -ne 0) {
    Write-Host "ERROR: Failed to install dependencies" -ForegroundColor Red
    Read-Host "Press Enter to exit"
    exit 1
}
Write-Host "✓ Dependencies installed" -ForegroundColor Green

# Step 3: Setup database schema
Write-Host ""
Write-Host "Step 3: Setting up database schema..." -ForegroundColor Yellow
npm run db:push
if ($LASTEXITCODE -ne 0) {
    Write-Host "ERROR: Failed to set up database schema" -ForegroundColor Red
    Write-Host ""
    Write-Host "Try running: npm run db:push" -ForegroundColor Yellow
    Write-Host ""
    Read-Host "Press Enter to exit"
    exit 1
}
Write-Host "✓ Database schema created" -ForegroundColor Green

# Success message
Write-Host ""
Write-Host "========================================" -ForegroundColor Green
Write-Host "Setup Complete!" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Green
Write-Host ""
Write-Host "Your application is ready to start!" -ForegroundColor Cyan
Write-Host ""
Write-Host "To start the full stack, run:" -ForegroundColor Yellow
Write-Host "  npm run dev"
Write-Host ""
Write-Host "Or start separately:" -ForegroundColor Yellow
Write-Host "  Terminal 1: npm run dev:api   (Backend on port 3001)"
Write-Host "  Terminal 2: npm run dev:web   (Frontend on port 3000)"
Write-Host ""
Write-Host "Application URLs:" -ForegroundColor Yellow
Write-Host "  Frontend: http://localhost:3000"
Write-Host "  Backend:  http://localhost:3001"
Write-Host "  API:      http://localhost:3001/api"
Write-Host ""
Write-Host "To view the database with Prisma Studio:" -ForegroundColor Yellow
Write-Host "  npm run db:studio"
Write-Host ""
Write-Host "========================================" -ForegroundColor Green
Write-Host ""
Read-Host "Press Enter to exit"
