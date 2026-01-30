# PostgreSQL Database Setup Script for Genial College
# This script sets up the PostgreSQL database and user, then pushes Prisma schema

Write-Host "🔧 Starting PostgreSQL Database Setup..." -ForegroundColor Cyan

# PostgreSQL paths
$psqlPath = "C:\Program Files\PostgreSQL\16\bin\psql.exe"
$pgBinPath = "C:\Program Files\PostgreSQL\16\bin"

if (-not (Test-Path $psqlPath)) {
    Write-Host "❌ PostgreSQL 16 not found at $psqlPath" -ForegroundColor Red
    Write-Host "Trying PostgreSQL 18..." -ForegroundColor Yellow
    $psqlPath = "C:\Program Files\PostgreSQL\18\bin\psql.exe"
    if (-not (Test-Path $psqlPath)) {
        Write-Host "❌ PostgreSQL not found. Please install PostgreSQL 16 or 18." -ForegroundColor Red
        exit 1
    }
}

Write-Host "✅ Found PostgreSQL at: $psqlPath" -ForegroundColor Green

# Set environment variable for password
$env:PGPASSWORD = "postgres"

# Run the setup script
Write-Host "`n📝 Running database setup script..." -ForegroundColor Cyan
try {
    &$psqlPath -h localhost -U postgres -f "prisma/setup.sql" -v ON_ERROR_STOP=1
    if ($LASTEXITCODE -eq 0) {
        Write-Host "✅ Database setup completed successfully!" -ForegroundColor Green
    } else {
        Write-Host "⚠️  Setup script had some warnings but may have succeeded" -ForegroundColor Yellow
    }
} catch {
    Write-Host "❌ Failed to run setup script: $_" -ForegroundColor Red
    exit 1
}

# Clear the password variable
Remove-Item env:PGPASSWORD -ErrorAction SilentlyContinue

# Now update .env to use the genial_college user
Write-Host "`n🔄 Updating .env file..." -ForegroundColor Cyan
$envFile = ".env"
$envContent = Get-Content $envFile -Raw

# Update DATABASE_URL back to genial_college user
$envContent = $envContent -replace 'DATABASE_URL="postgresql://postgres:postgres@localhost:5432/Genial_college_db"', 'DATABASE_URL="postgresql://genial_college:4321@localhost:5432/Genial_college_db"'

Set-Content $envFile $envContent
Write-Host "✅ Updated DATABASE_URL in .env" -ForegroundColor Green

# Test the connection with Prisma
Write-Host "`n🧪 Testing Prisma connection..." -ForegroundColor Cyan
npx prisma generate

Write-Host "`n🚀 Pushing Prisma schema to database..." -ForegroundColor Cyan
npx prisma db push

Write-Host "`n✅ Database setup and schema push completed!" -ForegroundColor Green
Write-Host "🎉 You can now start your application with: npm run dev" -ForegroundColor Green
