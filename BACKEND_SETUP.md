# BlueTag Loans Backend Setup Guide

## Overview

This guide covers the complete setup of the BlueTag Loans backend infrastructure, including database configuration, API endpoints, authentication, and deployment.

## Architecture

### Technology Stack
- **Framework**: Next.js 15 with App Router
- **Database**: PostgreSQL with Drizzle ORM
- **Authentication**: JWT tokens with bcrypt password hashing
- **API**: RESTful API with TypeScript
- **Validation**: Zod schema validation
- **Security**: Rate limiting, input sanitization, CORS protection

### Database Schema
- **Users**: Customer and admin user management
- **Loan Applications**: Application processing and tracking
- **Loans**: Active loan management
- **Payments**: Payment processing and history
- **Documents**: File upload and verification
- **Audit Logs**: System activity tracking

## Prerequisites

1. **Node.js** (v18 or higher)
2. **PostgreSQL** (v13 or higher)
3. **npm** or **yarn** package manager

## Installation

### 1. Install Dependencies

```bash
npm install
```

### 2. Database Setup

#### Install PostgreSQL
```bash
# Ubuntu/Debian
sudo apt update
sudo apt install postgresql postgresql-contrib

# macOS with Homebrew
brew install postgresql
brew services start postgresql

# Windows
# Download from https://www.postgresql.org/download/windows/
```

#### Create Database
```bash
# Connect to PostgreSQL
sudo -u postgres psql

# Create database and user
CREATE DATABASE bluetag_loans;
CREATE USER bluetag_user WITH PASSWORD 'your_secure_password';
GRANT ALL PRIVILEGES ON DATABASE bluetag_loans TO bluetag_user;
\q
```

### 3. Environment Configuration

Copy the example environment file and configure:

```bash
cp .env.example .env
```

Update `.env` with your configuration:

```env
# Database
DATABASE_URL=postgresql://bluetag_user:your_secure_password@localhost:5432/bluetag_loans

# JWT
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
JWT_EXPIRES_IN=7d

# Application
NODE_ENV=development
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### 4. Database Migration

Generate and run database migrations:

```bash
# Generate migration files
npm run db:generate

# Apply migrations to database
npm run db:migrate

# Seed database with initial data
npm run db:seed
```

### 5. Start Development Server

```bash
npm run dev
```

The API will be available at `http://localhost:3000/api`

## API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login

### Loans
- `POST /api/loans/apply` - Submit loan application
- `GET /api/loans/status` - Get loan status and history

### Payments
- `POST /api/payments/process` - Process loan payment
- `GET /api/payments/history` - Get payment history

### User Management
- `GET /api/user/profile` - Get user profile
- `PUT /api/user/profile` - Update user profile

### Admin (Requires admin/loan_officer role)
- `GET /api/admin/applications` - Get all applications
- `POST /api/admin/applications` - Review applications
- `GET /api/admin/users` - Manage users
- `GET /api/admin/reports` - Generate reports

## Database Management

### Useful Commands

```bash
# View database in browser
npm run db:studio

# Reset database (WARNING: Deletes all data)
npm run db:reset

# Generate new migration
npm run db:generate

# Apply migrations
npm run db:migrate
```

### Backup and Restore

```bash
# Backup database
pg_dump -U bluetag_user -h localhost bluetag_loans > backup.sql

# Restore database
psql -U bluetag_user -h localhost bluetag_loans < backup.sql
```

## Security Features

### Authentication & Authorization
- JWT token-based authentication
- Role-based access control (customer, admin, loan_officer)
- Password hashing with bcrypt (12 rounds)
- Token expiration and refresh

### Input Validation
- Zod schema validation for all API endpoints
- South African ID number validation (Luhn algorithm)
- Phone number format validation
- Email format validation
- Input sanitization to prevent XSS

### Rate Limiting
- Authentication endpoints: 5 requests per 15 minutes
- General endpoints: 100 requests per 15 minutes
- Payment endpoints: 10 requests per hour

### Data Protection
- SQL injection prevention with parameterized queries
- CORS protection
- Request logging and monitoring
- Audit trail for all user actions

## Testing

### Test Accounts (Created by seeding)

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@bluetagloans.co.za | Admin123! |
| Loan Officer | sarah.johnson@bluetagloans.co.za | Officer123! |
| Customer | john.doe@example.com | Customer123! |

### API Testing

Use tools like Postman, Insomnia, or curl:

```bash
# Register new user
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "firstName": "Test",
    "lastName": "User",
    "email": "test@example.com",
    "password": "TestPass123",
    "confirmPassword": "TestPass123",
    "phoneNumber": "0821234567",
    "idNumber": "9001015009089",
    "dateOfBirth": "1990-01-01",
    "address": {...},
    "employment": {...},
    "acceptTerms": true,
    "acceptPrivacy": true
  }'

# Login
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "TestPass123"
  }'

# Apply for loan (with token)
curl -X POST http://localhost:3000/api/loans/apply \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "requestedAmount": 5000,
    "loanPurpose": "medical_emergency",
    "repaymentTerm": 2,
    "monthlyExpenses": {...},
    "bankDetails": {...},
    "consentCreditCheck": true,
    "consentDataProcessing": true,
    "declarationTruthfulness": true
  }'
```

## Deployment

### Production Environment

1. **Environment Variables**
```env
NODE_ENV=production
DATABASE_URL=your-production-database-url
JWT_SECRET=your-production-jwt-secret
NEXT_PUBLIC_APP_URL=https://bluetagloans.co.za
```

2. **Database Setup**
```bash
# Run migrations on production
npm run db:migrate

# Seed production data (optional)
npm run db:seed
```

3. **Build and Start**
```bash
npm run build
npm start
```

### Docker Deployment

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

### Health Checks

The API includes health check endpoints:
- `GET /api/health` - Application health
- `GET /api/health/db` - Database connectivity

## Monitoring and Logging

### Application Logs
- Request/response logging
- Error tracking
- Performance monitoring
- Security event logging

### Database Monitoring
- Connection pool monitoring
- Query performance tracking
- Backup verification

## Troubleshooting

### Common Issues

1. **Database Connection Failed**
   - Check PostgreSQL is running
   - Verify DATABASE_URL in .env
   - Check firewall settings

2. **Migration Errors**
   - Ensure database exists
   - Check user permissions
   - Verify schema changes

3. **Authentication Issues**
   - Check JWT_SECRET configuration
   - Verify token expiration
   - Check user permissions

4. **API Errors**
   - Check request format
   - Verify authentication headers
   - Review error logs

### Debug Mode

Enable debug logging:
```env
LOG_LEVEL=debug
```

## Support

For technical support or questions:
- Email: tech@bluetagloans.co.za
- Documentation: See API_DOCUMENTATION.md
- Issues: Create GitHub issue with detailed description
