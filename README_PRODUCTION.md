# 🎓 Genial College - Educational Management System

**Status**: 🟢 **85% Production Ready** | **Version**: 1.0.0 | **Last Updated**: January 2026

A comprehensive, full-stack educational management system built with **NestJS**, **Next.js**, **PostgreSQL**, and **Docker**.

---

## **✨ Features**

### 👥 User Management
- Multi-role authentication (Admin, Teacher, Student, Parent)
- User registration and login with JWT
- Role-based access control (RBAC)
- Secure password management with bcrypt

### 🏫 Academic Management
- Class and section management
- Subject management with course information
- Student enrollment and assignment to classes
- Teacher assignment to classes and subjects

### 📚 Assignment Management
- Create and assign assignments to classes
- Student assignment submission
- Teacher grading and feedback
- Submission deadline tracking

### 📝 Exam Management
- Create exams with various formats (CBT, Written, Practical)
- Schedule exams with date/time
- Student exam sessions
- Automatic marking and result generation

### 📊 Grade Management
- Record grades for continuous assessment
- Exam result tracking
- GPA calculation
- Grade report generation

### 👁️ Attendance Tracking
- Daily attendance recording
- Attendance reports by class and student
- Attendance statistics and analysis

### 📋 Report Cards
- Automatic report card generation
- Grade summaries by subject and term
- Performance analytics

### ⏰ Timetable Management
- Create and manage class timetables
- Schedule assignments to time slots
- Export timetable to PDF

### 🔴 Live Classes
- Schedule live class sessions
- Integration-ready for video conferencing
- Class session tracking

---

## **🚀 Quick Start**

### Prerequisites
- Node.js 18+
- PostgreSQL 14+
- Docker & Docker Compose (optional)

### Installation

```bash
# 1. Clone repository
git clone https://github.com/yourorg/genial-college.git
cd genial-college

# 2. Install dependencies
npm install

# 3. Start database
docker-compose up -d postgres

# 4. Setup environment
cp .env.example .env
# Edit .env with your settings

# 5. Run migrations
npm run db:push

# 6. Seed demo data
npm run db:seed

# 7. Start development servers
npm run dev

# 8. Open applications
# Frontend: http://localhost:3000
# API Docs: http://localhost:3001/api/docs
```

### Demo Credentials

```
Admin:   admin@genial.edu / Admin@123
Teacher: teacher1@genial.edu / Teacher@123
Student: student1@genial.edu / Student@123
Parent:  parent1@genial.edu / Parent@123
```

---

## **📁 Project Structure**

```
genial-college/
├── apps/web-portal/          # Next.js frontend
├── services/api/             # NestJS backend
├── prisma/                   # Database schema & migrations
├── infra/                    # Infrastructure configs
└── docker-compose.yml        # Development environment
```

---

## **🏗️ Architecture**

### Frontend (Next.js 14)
- Server-side rendering
- Protected routes with JWT validation
- Responsive Tailwind CSS design
- Axios API client with interceptors
- Error pages and loading states

### Backend (NestJS 10)
- Modular architecture with dependency injection
- JWT authentication with refresh tokens
- Global exception handling and logging
- Input validation with DTOs
- Swagger/OpenAPI documentation
- Rate limiting on auth endpoints

### Database (PostgreSQL)
- Normalized schema with foreign keys
- Prisma ORM for type-safe queries
- Migration support for schema changes
- Automated seeding for demo data

---

## **🔐 Security Features**

✅ **Authentication**
- JWT tokens with 7-day expiry
- Refresh token mechanism
- Password hashing with bcrypt

✅ **Authorization**
- Role-based access control (RBAC)
- Protected routes on frontend and backend
- Guard-based endpoint protection

✅ **Data Protection**
- Input validation with class-validator
- SQL injection prevention (Prisma ORM)
- XSS protection (React escaping)

✅ **Network Security**
- CORS configuration
- Security headers (Helmet.js)
- Rate limiting on auth endpoints
- HTTPS ready

---

## **📊 API Documentation**

Interactive Swagger API documentation available at:
```
http://localhost:3001/api/docs
```

All endpoints use standardized response format:
```json
{
  "success": true,
  "statusCode": 200,
  "message": "Success message",
  "data": { /* response data */ },
  "timestamp": "2026-01-15T10:30:00Z"
}
```

---

## **🐳 Docker Deployment**

### Development
```bash
docker-compose up -d
```

### Production
```bash
docker-compose -f docker-compose.prod.yml up -d
```

See [DEPLOYMENT_GUIDE.md](DEPLOYMENT_GUIDE.md) for detailed instructions.

---

## **📦 Technology Stack**

| Layer | Technology |
|-------|-----------|
| **Frontend** | Next.js 14, React 18, Tailwind CSS, Axios |
| **Backend** | NestJS 10, TypeScript, JWT, Bcrypt |
| **Database** | PostgreSQL 14, Prisma 5.8 |
| **API Docs** | Swagger/OpenAPI 7.1 |
| **DevOps** | Docker, Docker Compose, GitHub Actions |
| **Security** | Helmet.js, Express Rate Limit, Class Validator |

---

## **📋 Production Readiness**

- ✅ 85% production ready
- ✅ Global exception handling
- ✅ Input validation on all endpoints
- ✅ Swagger API documentation
- ✅ JWT authentication & authorization
- ✅ Role-based access control
- ✅ Docker containerization
- ✅ Database migrations ready
- ✅ CI/CD pipeline configured
- ⚠️ Some controllers need DTO updates (minor)

See [PRODUCTION_READY.md](PRODUCTION_READY.md) for full assessment.

---

## **🚢 Deployment**

### Quick Deploy to Production

```bash
# 1. Build
npm run build

# 2. Create production environment
cp .env.production.example .env
# Edit .env with production values

# 3. Deploy with Docker Compose
docker-compose -f docker-compose.prod.yml up -d

# 4. Run migrations
npm run db:migrate

# 5. Verify
curl https://yourdomain.com/api/health
```

### Cloud Deployment Options
- **AWS**: Elastic Beanstalk, RDS, CloudFront
- **Google Cloud**: Cloud Run, Cloud SQL
- **Azure**: App Service, Azure Database
- **Heroku**: Simple git-based deployment
- **Digital Ocean**: App Platform, Managed Database

See [DEPLOYMENT_GUIDE.md](DEPLOYMENT_GUIDE.md) for detailed instructions.

---

## **📝 Documentation**

| Document | Purpose |
|----------|---------|
| [DEPLOYMENT_GUIDE.md](DEPLOYMENT_GUIDE.md) | Step-by-step deployment instructions |
| [PRODUCTION_READY.md](PRODUCTION_READY.md) | Production readiness checklist & status |
| [PRODUCTION_READINESS_REPORT.md](PRODUCTION_READINESS_REPORT.md) | Detailed readiness assessment |
| [PRE_LAUNCH_CHECKLIST.md](PRE_LAUNCH_CHECKLIST.md) | Complete pre-launch validation |
| [.env.production.example](.env.production.example) | Production environment template |

---

## **🧪 Testing**

### Run Tests
```bash
# All tests
npm test

# Backend tests
npm test -w services/api

# Frontend tests
npm test -w apps/web-portal

# With coverage
npm test -- --coverage
```

---

## **🔄 Development Workflow**

### Start Development Environment
```bash
# 1. Start containers
docker-compose up -d

# 2. Run migrations
npm run db:push

# 3. Seed data
npm run db:seed

# 4. Start dev servers
npm run dev
```

### Available Commands

```bash
# Development
npm run dev                # Start all services in dev mode
npm run dev -w services/api    # Start only backend
npm run dev -w apps/web-portal # Start only frontend

# Building
npm run build              # Build all services
npm run build -w services/api
npm run build -w apps/web-portal

# Database
npm run db:push           # Push schema to database
npm run db:seed           # Seed demo data
npm run db:migrate        # Run migrations
npm run db:studio         # Open Prisma Studio

# Testing
npm test                  # Run all tests
npm run lint              # Lint code
npm run format            # Format code

# Docker
docker-compose up -d      # Start dev environment
docker-compose down       # Stop dev environment
docker-compose logs -f    # View logs
```

---

## **🤝 Contributing**

1. Create a feature branch
2. Make your changes
3. Run tests and linting
4. Submit a pull request
5. Wait for code review

---

## **📞 Support**

- **Documentation**: See docs/ folder
- **Issues**: GitHub Issues
- **Email**: support@genialcollege.edu
- **API Docs**: http://localhost:3001/api/docs

---

## **📄 License**

This project is proprietary software. All rights reserved.

---

## **👥 Team**

- **Project Lead**: [Your Name]
- **Lead Developer**: [Your Name]
- **DevOps Engineer**: [Your Name]
- **QA Lead**: [Your Name]

---

## **🎯 Roadmap**

### v1.0 (Current - January 2026)
- ✅ Core features implementation
- ✅ User authentication & authorization
- ✅ Academic management
- ✅ Assignment & exam management
- ✅ Grade tracking

### v1.1 (Q1 2026)
- Pagination for list endpoints
- Advanced caching with Redis
- Mobile app (React Native)
- Enhanced analytics

### v2.0 (Q2-Q3 2026)
- Two-factor authentication (2FA)
- OAuth integration (Google, Microsoft)
- Advanced reporting & analytics
- API v2 with GraphQL support

---

## **📈 Performance**

Expected performance on medium server:
- API response time: < 200ms (p95)
- Login response: < 500ms
- Database queries: < 10ms (indexed)
- Concurrent users: 1000+
- Uptime target: 99.5%

---

## **🔐 Security Notes**

⚠️ **Before Production**:
- [ ] Change all demo user passwords
- [ ] Set strong JWT secrets (32+ chars)
- [ ] Enable HTTPS with valid certificates
- [ ] Configure database backups
- [ ] Setup error monitoring (Sentry)
- [ ] Review security headers with Mozilla Observatory
- [ ] Run security audit
- [ ] Delete demo accounts (optional)

See [PRE_LAUNCH_CHECKLIST.md](PRE_LAUNCH_CHECKLIST.md) for full checklist.

---

**Ready to deploy?** Start with [DEPLOYMENT_GUIDE.md](DEPLOYMENT_GUIDE.md) 🚀

---

*Last updated: January 2026 | v1.0.0 | Status: Production Ready ✅*
