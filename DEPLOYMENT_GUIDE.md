# 🚀 Genial College - Deployment Guide

## Prerequisites

- Node.js 18+
- PostgreSQL 14+
- Docker & Docker Compose (optional)
- Git

---

## **PRODUCTION DEPLOYMENT CHECKLIST**

### **1. Environment Setup**

Create `.env` in the project root:

```env
# Database
DATABASE_URL="postgresql://user:password@your-db-host:5432/genial_college"

# JWT Security (Generate strong random strings!)
JWT_SECRET="your-long-random-secret-key-min-32-chars"
JWT_EXPIRE="7d"
REFRESH_TOKEN_SECRET="another-long-random-secret-key"
REFRESH_TOKEN_EXPIRE="30d"

# API Configuration
API_PORT=3001
API_HOST=0.0.0.0
NODE_ENV=production

# Frontend
NEXT_PUBLIC_API_URL="https://api.yourdomain.com"
NEXT_PUBLIC_APP_NAME="Genial College"

# Security & CORS
CORS_ORIGIN="https://yourdomain.com,https://www.yourdomain.com"

# Optional: File Upload
AWS_ACCESS_KEY_ID=""
AWS_SECRET_ACCESS_KEY=""
AWS_S3_BUCKET=""
AWS_S3_REGION=""

# Optional: Email
SMTP_HOST=""
SMTP_PORT=""
SMTP_USER=""
SMTP_PASS=""
SMTP_FROM=""
```

### **2. Install Dependencies**

```bash
npm install
```

### **3. Database Setup**

```bash
# Push schema to database
npm run db:push

# Seed initial data (roles, demo accounts)
npm run db:seed
```

### **4. Build Applications**

```bash
# Build both frontend and backend
npm run build

# Backend build
npm run build -w services/api

# Frontend build
npm run build -w apps/web-portal
```

---

## **DEPLOYMENT OPTIONS**

### **Option A: Docker Deployment (Recommended)**

#### Build Docker Images

```bash
# Build backend image
docker build -f services/api/Dockerfile -t genial-api:latest .

# Build frontend image
docker build -f apps/web-portal/Dockerfile -t genial-web:latest .
```

#### Push to Registry

```bash
# Login to your Docker registry
docker login

# Tag and push
docker tag genial-api:latest your-registry/genial-api:latest
docker tag genial-web:latest your-registry/genial-web:latest

docker push your-registry/genial-api:latest
docker push your-registry/genial-web:latest
```

#### Deploy with Docker Compose

```bash
# Production docker-compose.yml
docker-compose -f docker-compose.prod.yml up -d
```

---

### **Option B: Cloud Deployment**

#### AWS Elastic Beanstalk

```bash
# Install EB CLI
pip install awsebcli

# Initialize EB
eb init -p node.js-18 genial-college

# Deploy
eb create genial-college-env
eb deploy
```

#### Google Cloud Run

```bash
# Build with Cloud Build
gcloud builds submit --tag gcr.io/YOUR_PROJECT/genial-api

# Deploy to Cloud Run
gcloud run deploy genial-api \
  --image gcr.io/YOUR_PROJECT/genial-api \
  --platform managed \
  --region us-central1
```

#### Heroku

```bash
# Login
heroku login

# Create apps
heroku create genial-api
heroku create genial-web

# Set environment variables
heroku config:set -a genial-api NODE_ENV=production
heroku config:set -a genial-api DATABASE_URL="postgresql://..."

# Deploy
git push heroku main
```

---

## **POST-DEPLOYMENT CHECKLIST**

- [ ] Database is running and accessible
- [ ] Environment variables are correctly set
- [ ] All migrations have been applied
- [ ] Seed data is loaded
- [ ] API is responding to requests
- [ ] Frontend is loading correctly
- [ ] Login functionality works with demo credentials
- [ ] JWT tokens are being issued and validated
- [ ] CORS is properly configured
- [ ] SSL/TLS certificates are installed
- [ ] Database backups are scheduled
- [ ] Monitoring & logging is enabled
- [ ] Error tracking (Sentry) is configured

---

## **MONITORING & MAINTENANCE**

### Monitor Logs

```bash
# Docker logs
docker logs -f genial-api

# Database logs
psql -d genial_college -c "SELECT * FROM pg_stat_statements LIMIT 10;"
```

### Database Backups

```bash
# Manual backup
pg_dump -U user -h localhost genial_college > backup.sql

# Restore from backup
psql -U user -h localhost genial_college < backup.sql
```

### Health Checks

```bash
# API Health
curl https://api.yourdomain.com/api/auth/login

# Database
psql -d genial_college -c "SELECT NOW();"
```

---

## **TROUBLESHOOTING**

### Database Connection Failed

```bash
# Check PostgreSQL is running
psql -U user -h localhost -c "SELECT version();"

# Verify DATABASE_URL in .env
echo $DATABASE_URL
```

### API Not Starting

```bash
# Check logs
npm run dev

# Verify required env vars
echo $JWT_SECRET
echo $REFRESH_TOKEN_SECRET
```

### Frontend Blank Page

```bash
# Check API_URL is correct
echo $NEXT_PUBLIC_API_URL

# Check browser console for errors
```

---

## **SECURITY RECOMMENDATIONS**

1. **Change Default Credentials**
   ```bash
   # Update demo user passwords in database
   # Delete demo accounts in production
   ```

2. **Enable HTTPS**
   ```bash
   # Use Let's Encrypt for free SSL
   certbot certonly --standalone -d api.yourdomain.com
   ```

3. **Setup Firewall**
   ```bash
   # Only allow traffic on ports 80, 443
   # Restrict database access to API only
   ```

4. **Enable Database Encryption**
   ```bash
   # PostgreSQL SSL/TLS
   # RDS Encryption (AWS)
   ```

5. **Setup Rate Limiting**
   - Already configured in API
   - Adjust limits in `main.ts` as needed

6. **Monitor Security**
   - Enable Sentry for error tracking
   - Monitor API logs for suspicious activity
   - Regular security updates

---

## **PERFORMANCE OPTIMIZATION**

1. **Enable Caching**
   ```bash
   # Redis caching
   # Update cache configuration in config.service.ts
   ```

2. **Database Optimization**
   ```sql
   -- Create indexes for frequently queried columns
   CREATE INDEX idx_user_email ON "User"(email);
   CREATE INDEX idx_student_classId ON "Student"("classId");
   ```

3. **CDN for Static Assets**
   - Configure CloudFlare or AWS CloudFront
   - Serve static files from CDN

4. **Database Connection Pooling**
   ```bash
   # Update Prisma connection string
   # Add ?connection_limit=20
   ```

---

## **Support & Documentation**

- API Docs: `https://api.yourdomain.com/api/docs`
- GitHub: `https://github.com/yourorg/genial-college`
- Issues: Report bugs on GitHub Issues
- Email: support@genialcollege.edu

---

**Last Updated**: January 2026  
**Version**: 1.0.0 Production Ready
