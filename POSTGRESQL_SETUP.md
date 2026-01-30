# PostgreSQL Installation Guide for Windows

## Quick Start (TL;DR)

1. Download PostgreSQL 16: https://www.postgresql.org/download/windows/
2. Run installer, set password to `genialpass` or any secure password
3. Open PowerShell and run:
   ```powershell
   psql -U postgres
   ```
4. Copy-paste the SQL commands below into psql
5. Done! Your database is ready

---

## Detailed Installation Steps

### Step 1: Download PostgreSQL

1. Go to: https://www.postgresql.org/download/windows/
2. Click **"Download the installer"** 
3. Select **PostgreSQL 16** (latest stable version)
4. Choose your Windows version (32-bit or 64-bit)

### Step 2: Run the Installer

1. Double-click the downloaded `.exe` file
2. Click **Next** on the welcome screen
3. Accept the license agreement
4. Choose installation directory (default is fine)
5. Select components (keep all defaults):
   - PostgreSQL Server ✓
   - pgAdmin 4 ✓
   - Stack Builder ✓
   - Command Line Tools ✓
6. Click **Next**

### Step 3: Set the Password

1. When prompted for "Password", enter a strong password
   - **Recommendation**: Use `genialpass` for local development (change for production)
   - **Important**: Remember this password!
2. Confirm the password
3. Click **Next**

### Step 4: Configure Port

1. Keep the port as **5432** (default)
2. Click **Next**

### Step 5: Select Locale

1. Keep the locale as **Default locale**
2. Click **Next**

### Step 6: Complete Installation

1. Review the summary
2. Click **Install**
3. Wait for installation to complete (~2-5 minutes)
4. Uncheck "Stack Builder" at the end
5. Click **Finish**

---

## Verify Installation

### Method 1: Command Prompt/PowerShell

Open PowerShell and run:
```powershell
psql --version
```

You should see something like:
```
psql (PostgreSQL) 16.1
```

### Method 2: pgAdmin

1. Search for "pgAdmin" in Windows Start Menu
2. Click it to open (opens in browser)
3. Default login: `postgres` / password you set
4. If it works, PostgreSQL is installed! ✓

---

## Create the Database & User

### Quick Setup (Copy-Paste)

1. Open **PowerShell** or **Command Prompt**
2. Run:
   ```powershell
   psql -U postgres
   ```
   When prompted, enter the password you set during installation

3. You should see the `postgres=#` prompt

4. **Copy ALL of this and paste it:**
   ```sql
   CREATE DATABASE genial_college;
   CREATE USER genialuser WITH PASSWORD 'genialpass';
   ALTER ROLE genialuser SET client_encoding TO 'utf8';
   ALTER ROLE genialuser SET default_transaction_isolation TO 'read committed';
   ALTER ROLE genialuser SET default_transaction_deferrable TO on;
   GRANT ALL PRIVILEGES ON DATABASE genial_college TO genialuser;
   \q
   ```

5. You should see `genial_college` database and `genialuser` user created

### Step-by-Step Explanation

```sql
-- Create the database for Genial College
CREATE DATABASE genial_college;

-- Create a user for the application
CREATE USER genialuser WITH PASSWORD 'genialpass';

-- Set UTF-8 encoding (for international characters)
ALTER ROLE genialuser SET client_encoding TO 'utf8';

-- Set transaction isolation level
ALTER ROLE genialuser SET default_transaction_isolation TO 'read committed';

-- Set deferred transactions
ALTER ROLE genialuser SET default_transaction_deferrable TO on;

-- Give the user full permissions
GRANT ALL PRIVILEGES ON DATABASE genial_college TO genialuser;

-- Exit psql
\q
```

---

## Verify Database Setup

### Check if Database Exists

```powershell
psql -U genialuser -d genial_college -c "SELECT 1;"
```

If successful, you'll see:
```
 ?column?
----------
        1
(1 row)
```

### List All Databases

```powershell
psql -U postgres -l
```

You should see `genial_college` in the list.

### Connect to the Database

```powershell
psql -U genialuser -d genial_college
```

Shows:
```
psql (16.1)
Type "help" for help.

genial_college=>
```

Type `\dt` to see tables (will be empty until you run migrations):
```
         List of relations
 Schema |       Name        | Type  |  Owner
--------+-------------------+-------+---------
 public | __EFMigrationsHistory | table | genialuser
 ...
(X rows)
```

---

## Troubleshooting

### ❌ "psql: command not found"

**Problem**: PostgreSQL is not in your PATH

**Solution**:
1. Add PostgreSQL to PATH:
   - Right-click "This PC" → Properties
   - Click "Advanced system settings"
   - Click "Environment Variables"
   - Find `Path` in System variables
   - Click "Edit"
   - Click "New" and add: `C:\Program Files\PostgreSQL\16\bin`
   - Click OK
2. Restart PowerShell
3. Try `psql --version` again

### ❌ "password authentication failed for user 'postgres'"

**Problem**: Wrong password

**Solution**:
1. Open pgAdmin 4
2. Reset the postgres password through the GUI
3. Or reinstall PostgreSQL with a password you remember

### ❌ "could not connect to server: No such file or directory"

**Problem**: PostgreSQL service is not running

**Solution**:
1. Open Services (Windows key + R → services.msc)
2. Find "postgresql-x64-16" (or similar)
3. Right-click → Start
4. Try the connection again

### ❌ "database 'genial_college' does not exist"

**Problem**: You haven't created the database yet

**Solution**: Follow the "Create the Database & User" section above

### ❌ Port 5432 already in use

**Problem**: Another application is using the port

**Solution**:
1. Check what's using port 5432:
   ```powershell
   netstat -ano | findstr :5432
   ```
2. Either:
   - Stop that application
   - Or change PostgreSQL port during installation

---

## Update Environment File

Once the database is created, verify your `.env` file has:

```dotenv
DATABASE_URL="postgresql://genialuser:genialpass@localhost:5432/genial_college"
```

**If you changed the password**, update it:
```dotenv
DATABASE_URL="postgresql://genialuser:YOUR_PASSWORD@localhost:5432/genial_college"
```

---

## Next Steps

After successful PostgreSQL setup:

1. ✅ PostgreSQL installed
2. ✅ Database and user created
3. ✅ `.env` file configured
4. Now run from project root:
   ```powershell
   npm install
   npm run db:push
   npm run dev
   ```

Your application will be available at:
- Frontend: http://localhost:3000
- Backend: http://localhost:3001

---

## Backup Your Database

### Full Database Backup
```powershell
pg_dump -U genialuser -d genial_college > backup.sql
```

### Restore from Backup
```powershell
psql -U genialuser -d genial_college < backup.sql
```

---

## Useful PostgreSQL Commands

```powershell
# Connect as postgres user
psql -U postgres

# Connect to specific database
psql -U genialuser -d genial_college

# List all databases
\l

# List all tables in current database
\dt

# Describe a table
\d table_name

# Quit psql
\q

# Execute SQL file
psql -U genialuser -d genial_college -f script.sql

# Show current user
SELECT current_user;

# Show database version
SELECT version();
```

---

## Additional Resources

- PostgreSQL Official Docs: https://www.postgresql.org/docs/
- pgAdmin: https://www.pgadmin.org/
- PostgreSQL Downloads: https://www.postgresql.org/download/

---

**You're all set!** Your PostgreSQL database is ready for Genial College. 🚀
