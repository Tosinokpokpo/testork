# Genial College - Online Portal

An comprehensive online learning platform for Nigerian schools featuring admin, teacher, student, and parent portals with exams, assignments, timetable, and live classes.

## ⚡ Quick Start

### 🚀 First Time Setup? Start Here!

**For Windows Users:**
```powershell
# Run the automated setup script
powershell -ExecutionPolicy Bypass -File setup.ps1
```

**Manual Setup:**
1. [PostgreSQL Setup Guide](./POSTGRESQL_SETUP.md) - Install and configure database
2. [Full Setup Guide](./SETUP_GUIDE.md) - Complete step-by-step instructions
3. [Configuration Reference](./CONFIG_REFERENCE.md) - All configuration details

**Quick Commands:**
```bash
npm install                # Install dependencies
npm run db:push           # Create database tables
npm run dev               # Start frontend & backend
```

**Access Your Application:**
- Frontend: http://localhost:3000
- Backend API: http://localhost:3001
- Prisma Studio: http://localhost:5555 (run `npm run db:studio`)

---

## 🚀 Features

- **Multi-Role Portal System**: Admin, Teachers, Students, Parents
- **Academic Management**: Classes, Subjects, Timetables
- **Assignments & Submissions**: Create, submit, and grade assignments
- **Computer-Based Testing (CBT)**: Secure exam engine with question randomization
- **Quizzes**: Quick assessments with instant feedback
- **Timetable Maker**: Intelligent scheduling algorithm
- **Report Cards**: Automated generation and publishing
- **Attendance Tracking**: Daily attendance records
- **Live Classes**: Real-time video sessions with recordings
- **Grades Management**: CA and exam mark tracking with GPA calculation
- **Notifications**: Email, SMS, and in-app alerts

## 📋 Tech Stack

- **Frontend**: Next.js 14, React 18, Tailwind CSS, Zustand
- **Backend**: NestJS, TypeScript, Express
- **Database**: PostgreSQL, Prisma ORM
- **Cache/Sessions**: Redis
- **Authentication**: JWT tokens
- **Containerization**: Docker & Docker Compose
- **Real-time**: WebSocket (Socket.IO ready), Jitsi integration

## 🛠️ Prerequisites

- Node.js 18+ and npm
- Docker & Docker Compose (optional)
- PostgreSQL 14+ (if not using Docker)
- Redis (if not using Docker)

## 📦 Installation

### Using Docker (Recommended)

\`\`\`bash
# Clone and navigate to project
cd "Genial College"

# Copy environment file
cp .env.example .env

# Start all services
docker-compose up -d

# Initialize database (in a new terminal)
docker-compose exec api npm run db:push
\`\`\`

The application will be available at:
- Frontend: http://localhost:3000
- API: http://localhost:3001
- Database: localhost:5432

### Manual Setup

\`\`\`bash
# Install dependencies
npm install

# Setup environment variables
cp .env.example .env
# Edit .env with your database credentials

# Initialize database
npm run db:push

# Start development servers
npm run dev

# Or run separately:
npm run dev:api    # Terminal 1
npm run dev:web    # Terminal 2
\`\`\`

## 🗄️ Database

The project uses Prisma ORM for database management.

\`\`\`bash
# Push schema to database
npm run db:push

# Open Prisma Studio GUI
npm run db:studio

# Create migration
npm run db:migrate
\`\`\`

## 🔑 Default Credentials (Development)

Demo accounts will be created on first login:

- **Admin**: admin@genial.edu / password
- **Teacher**: teacher@genial.edu / password
- **Student**: student@genial.edu / password
- **Parent**: parent@genial.edu / password

## 📁 Project Structure

\`\`\`
Genial College/
├── apps/
│   └── web-portal/          # Next.js frontend
│       ├── src/pages/       # Page components
│       ├── src/components/  # Reusable components
│       └── src/services/    # API & store services
├── services/
│   └── api/                 # NestJS backend
│       ├── src/modules/     # Feature modules
│       ├── src/config/      # Configuration
│       └── src/common/      # Guards, utilities
├── libs/
│   └── shared/              # Shared types & utilities
├── prisma/
│   └── schema.prisma        # Database schema
├── infra/                   # Infrastructure configs
└── docker-compose.yml       # Docker setup
\`\`\`

## 🔌 API Endpoints

### Authentication
- POST `/api/auth/login` - User login
- POST `/api/auth/register` - User registration

### Students
- GET `/api/students/:id` - Get student profile
- GET `/api/students/:id/timetable` - Get student timetable
- GET `/api/students/:id/assignments` - Get assignments

### Exams (CBT)
- GET `/api/exams` - List all exams
- POST `/api/exams` - Create exam
- POST `/api/exams/:id/questions` - Add questions
- POST `/api/exams/:id/start-session` - Start exam session
- POST `/api/exams/:sessionId/submit` - Submit exam

### Assignments
- GET `/api/assignments` - List assignments
- POST `/api/assignments` - Create assignment
- POST `/api/assignments/:id/submit` - Submit assignment
- POST `/api/assignments/submission/:id/grade` - Grade submission

### Timetable
- GET `/api/timetable/class/:classId` - Get class timetable
- POST `/api/timetable/slots` - Create timetable slot
- POST `/api/timetable/generate` - Generate timetable (algorithm-based)

### Report Cards
- GET `/api/report-cards/student/:studentId` - Get report card
- POST `/api/report-cards/generate` - Generate report card
- POST `/api/report-cards/:id/publish` - Publish report card

### Attendance
- POST `/api/attendance/record` - Record attendance
- GET `/api/attendance/student/:studentId` - Get student attendance

### Live Classes
- POST `/api/live-classes` - Create live session
- POST `/api/live-classes/:id/start` - Start session
- GET `/api/live-classes/class/:classId/upcoming` - Get upcoming sessions

### Grades
- POST `/api/grades/record` - Record grade
- GET `/api/grades/student/:studentId` - Get student grades

## 🔐 Environment Variables

Create a `.env` file in the root directory:

\`\`\`env
# Database
DATABASE_URL="postgresql://user:password@localhost:5432/genial_college"

# JWT
JWT_SECRET="your-secret-key-change-in-production"
JWT_EXPIRE="7d"
REFRESH_TOKEN_SECRET="your-refresh-secret"
REFRESH_TOKEN_EXPIRE="30d"

# API
API_PORT=3001
API_HOST=localhost
NODE_ENV=development

# Frontend
NEXT_PUBLIC_API_URL="http://localhost:3001/api"
NEXT_PUBLIC_APP_NAME="Genial College"

# File Upload (optional)
AWS_ACCESS_KEY_ID=""
AWS_SECRET_ACCESS_KEY=""
AWS_S3_BUCKET=""

# Email (optional)
SMTP_HOST=""
SMTP_PORT=""
SMTP_USER=""
SMTP_PASS=""

# Live Classes
JITSI_SERVER_URL="https://meet.jit.si"
ZOOM_CLIENT_ID=""
ZOOM_CLIENT_SECRET=""
\`\`\`

## 🚀 Deployment

### Docker Deployment

\`\`\`bash
# Build images
docker-compose build

# Push to registry
docker tag genial-api your-registry/genial-api:latest
docker tag genial-web your-registry/genial-web:latest

# Deploy on cloud (AWS ECS, GCP Cloud Run, etc.)
\`\`\`

### Environment Setup for Production

1. Use strong JWT secrets
2. Configure proper database backups
3. Set up Redis cluster for caching
4. Configure CDN for static assets
5. Enable rate limiting and CORS properly
6. Use HTTPS everywhere
7. Set up monitoring and logging (e.g., Sentry, LogRocket)

## 🤝 Contributing

1. Clone the repository
2. Create feature branch: `git checkout -b feature/amazing-feature`
3. Commit changes: `git commit -m 'Add amazing feature'`
4. Push to branch: `git push origin feature/amazing-feature`
5. Open Pull Request

## 📝 License

MIT License - see LICENSE file for details

## 📧 Support

For issues or questions:
- Create an issue on GitHub
- Email: support@genialcollege.edu

## 🎯 Roadmap

- [ ] Mobile app (React Native)
- [ ] Advanced analytics dashboard
- [ ] AI-powered plagiarism detection
- [ ] Integration with payment gateways
- [ ] Enhanced live class with breakout rooms
- [ ] Offline mode support
- [ ] Multi-language support
- [ ] Advanced timetable optimization algorithm

---

Built with ❤️ for Nigerian Educational Excellence
