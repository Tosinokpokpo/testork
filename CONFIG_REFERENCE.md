# Genial College - Configuration Reference

## Current Setup

### Database Connection
```
Host: localhost
Port: 5432
Database: genial_college
User: genialuser
Password: genialpass
Connection String: postgresql://genialuser:genialpass@localhost:5432/genial_college
```

### Backend Configuration
```
Port: 3001
Environment: development
CORS Origin: http://localhost:3000
JWT Secret: dev-secret-key-change-in-production
```

### Frontend Configuration
```
Port: 3000
API URL: http://localhost:3001/api
Environment: development
```

---

## Architecture Overview

```
┌─────────────────────────────────────────────────────────────┐
│                     Genial College Portal                   │
└─────────────────────────────────────────────────────────────┘

┌────────────────────┐          ┌──────────────────────────┐
│   FRONTEND         │          │   BACKEND API            │
│ (Next.js)          │◄────────►│ (NestJS)                │
│ Port: 3000         │ HTTP     │ Port: 3001              │
│                    │ REST API │                         │
│ - Dashboard        │          │ - Authentication        │
│ - User Mgmt        │          │ - Data Processing       │
│ - Classes          │          │ - Business Logic        │
│ - Reports          │          │                         │
└────────────────────┘          └──────────────────────────┘
                                         │
                                         │ SQL
                                         ▼
                                 ┌──────────────────┐
                                 │  PostgreSQL DB   │
                                 │  Port: 5432      │
                                 │                  │
                                 │ - Users          │
                                 │ - Students       │
                                 │ - Teachers       │
                                 │ - Classes        │
                                 │ - Assignments    │
                                 │ - Grades         │
                                 │ - Reports        │
                                 └──────────────────┘
```

---

## Environment Variables Explanation

### .env (Root Level)

| Variable | Value | Purpose |
|----------|-------|---------|
| DATABASE_URL | postgresql://genialuser:genialpass@localhost:5432/genial_college | Prisma database connection |
| API_PORT | 3001 | Backend server port |
| API_HOST | localhost | Backend server host |
| NODE_ENV | development | Environment mode |
| CORS_ORIGIN | http://localhost:3000 | Allowed frontend origin |
| NEXT_PUBLIC_API_URL | http://localhost:3001/api | Frontend API endpoint |
| NEXT_PUBLIC_APP_NAME | Genial College | App name (exposed to frontend) |
| JWT_SECRET | dev-secret-key-change-in-production | JWT token secret |
| JWT_EXPIRE | 7d | JWT token expiration |
| REFRESH_TOKEN_SECRET | dev-refresh-secret | Refresh token secret |
| REFRESH_TOKEN_EXPIRE | 30d | Refresh token expiration |

**Variables with NEXT_PUBLIC_ prefix are exposed to the browser.**

---

## File Structure

```
├── apps/
│   └── web-portal/           # Next.js Frontend
│       ├── src/
│       │   ├── components/   # React components
│       │   ├── pages/        # Next.js pages
│       │   ├── services/     # API service (api.ts)
│       │   └── styles/       # Tailwind CSS
│       └── package.json
│
├── services/
│   └── api/                  # NestJS Backend
│       ├── src/
│       │   ├── modules/      # Feature modules
│       │   ├── common/       # Shared utilities
│       │   ├── config/       # Configuration
│       │   ├── app.module.ts # Root module
│       │   └── main.ts       # Entry point
│       └── package.json
│
├── prisma/
│   ├── schema.prisma         # Database schema
│   └── seed.ts              # Database seeding
│
├── .env                      # Environment variables
├── docker-compose.yml        # Docker configuration
└── package.json              # Root package (monorepo)
```

---

## Key API Endpoints

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration
- `POST /api/auth/refresh` - Refresh token
- `POST /api/auth/logout` - User logout

### Users
- `GET /api/users` - Get all users
- `GET /api/users/:id` - Get user by ID
- `POST /api/users` - Create user
- `PATCH /api/users/:id` - Update user

### Students
- `GET /api/students` - Get all students
- `GET /api/students/:id` - Get student details
- `POST /api/students` - Create student
- `PATCH /api/students/:id` - Update student

### Classes
- `GET /api/classes` - Get all classes
- `POST /api/classes` - Create class

### Assignments
- `GET /api/assignments` - Get all assignments
- `POST /api/assignments` - Create assignment
- `POST /api/assignments/:id/submit` - Submit assignment

---

## Frontend API Service (api.ts)

```typescript
import axios from 'axios';

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  timeout: 10000,
});

// Automatically adds JWT token to all requests
// Handles 401 errors by redirecting to login
```

### Usage Example in Components:
```typescript
import api from '@/services/api';

// Make API calls
const response = await api.get('/students');
const newUser = await api.post('/users', userData);
```

---

## Database Schema Models

### Core Models
- **User** - User account (Admin, Teacher, Student, Parent, Staff)
- **Role** - User roles and permissions
- **Student** - Student information
- **Teacher** - Teacher information
- **Parent** - Parent information
- **Staff** - Staff information
- **Class** - Class information
- **Subject** - Subject information

### Academic Models
- **Assignment** - Class assignments
- **AssignmentSubmission** - Student submissions
- **Exam** - Exam information
- **ExamSession** - Exam session details
- **Grade** - Student grades
- **ReportCard** - Report cards

### Operational Models
- **Attendance** - Student attendance records
- **Timetable** - Class schedule
- **LiveSession** - Live class sessions

---

## Troubleshooting Commands

### Database Issues
```bash
# Check database connection
psql -U genialuser -d genial_college -c "SELECT 1;"

# View all tables
npm run db:studio

# Reset database (WARNING: deletes all data)
npm run db:push --force-reset

# Create migration
npm run db:migrate
```

### Backend Issues
```bash
# Check if port 3001 is in use
netstat -ano | findstr :3001

# Kill process on port 3001
taskkill /PID <PID> /F

# Rebuild backend
npm run build -w services/api
```

### Frontend Issues
```bash
# Check if port 3000 is in use
netstat -ano | findstr :3000

# Clear Next.js cache
rm -r apps/web-portal/.next

# Rebuild frontend
npm run build -w apps/web-portal
```

---

## Development Workflow

1. **Start Backend**
   ```bash
   npm run dev:api
   ```

2. **Start Frontend** (in separate terminal)
   ```bash
   npm run dev:web
   ```

3. **Open Application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:3001

4. **Make Code Changes**
   - Changes auto-reload in both frontend and backend

5. **Access Database**
   ```bash
   npm run db:studio
   ```
   - Opens Prisma Studio at http://localhost:5555

---

## Production Deployment Checklist

- [ ] Update `JWT_SECRET` to a strong random value
- [ ] Update `REFRESH_TOKEN_SECRET` to a strong random value
- [ ] Set `NODE_ENV` to "production"
- [ ] Use a production PostgreSQL database
- [ ] Set strong database password
- [ ] Configure proper CORS_ORIGIN for your domain
- [ ] Set up SSL/TLS certificates
- [ ] Configure proper email settings (SMTP_*)
- [ ] Configure AWS S3 for file uploads (optional)
- [ ] Set up CI/CD pipeline
- [ ] Configure monitoring and logging
- [ ] Set up database backups

---

## Support

For issues or questions, refer to:
- [SETUP_GUIDE.md](./SETUP_GUIDE.md) - Detailed setup instructions
- [BUG_FIX_REPORT.md](./BUG_FIX_REPORT.md) - Known issues and fixes
- [NestJS Documentation](https://docs.nestjs.com)
- [Next.js Documentation](https://nextjs.org/docs)
- [Prisma Documentation](https://www.prisma.io/docs)
