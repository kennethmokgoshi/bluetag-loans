# BlueTag Loans API Documentation

## Overview

The BlueTag Loans API provides comprehensive endpoints for managing loan applications, user accounts, payments, and administrative functions. All API endpoints return JSON responses and use standard HTTP status codes.

## Base URL

```
Development: http://localhost:3000/api
Production: https://bluetagloans.co.za/api
```

## Authentication

Most endpoints require authentication using JWT tokens. Include the token in the Authorization header:

```
Authorization: Bearer <your-jwt-token>
```

## Response Format

All API responses follow this standard format:

```json
{
  "success": boolean,
  "data": object | array | null,
  "message": string,
  "error": string,
  "pagination": {
    "page": number,
    "limit": number,
    "total": number,
    "totalPages": number
  }
}
```

## Authentication Endpoints

### Register User

**POST** `/auth/register`

Register a new customer account.

**Request Body:**
```json
{
  "firstName": "John",
  "lastName": "Doe",
  "email": "john.doe@example.com",
  "phoneNumber": "0821234567",
  "idNumber": "8001015009087",
  "dateOfBirth": "1980-01-01",
  "password": "SecurePass123",
  "confirmPassword": "SecurePass123",
  "address": {
    "streetAddress": "123 Main Street",
    "suburb": "Mabopane",
    "city": "Pretoria",
    "province": "Gauteng",
    "postalCode": "0190"
  },
  "employment": {
    "employmentType": "employed",
    "employerName": "ABC Company",
    "jobTitle": "Software Developer",
    "monthlyIncome": 15000,
    "employmentStartDate": "2020-01-01"
  },
  "acceptTerms": true,
  "acceptPrivacy": true
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "user": {
      "id": "uuid",
      "firstName": "John",
      "lastName": "Doe",
      "email": "john.doe@example.com",
      "role": "customer"
    },
    "token": "jwt-token"
  },
  "message": "Registration successful"
}
```

### Login User

**POST** `/auth/login`

Authenticate user and receive JWT token.

**Request Body:**
```json
{
  "email": "john.doe@example.com",
  "password": "SecurePass123",
  "rememberMe": false
}
```

## Loan Endpoints

### Apply for Loan

**POST** `/loans/apply`

Submit a new loan application.

**Headers:** `Authorization: Bearer <token>`

**Request Body:**
```json
{
  "requestedAmount": 5000,
  "loanPurpose": "medical_emergency",
  "repaymentTerm": 2,
  "monthlyExpenses": {
    "housing": 3000,
    "transport": 1500,
    "food": 2000,
    "utilities": 800,
    "insurance": 500,
    "debt": 1000,
    "other": 500
  },
  "bankDetails": {
    "bankName": "Standard Bank",
    "accountNumber": "12345678901",
    "branchCode": "051001",
    "accountType": "savings",
    "accountHolderName": "John Doe"
  },
  "consentCreditCheck": true,
  "consentDataProcessing": true,
  "declarationTruthfulness": true
}
```

### Get Loan Status

**GET** `/loans/status`

Get user's loan applications and active loans.

**Headers:** `Authorization: Bearer <token>`

**Query Parameters:**
- `page` (optional): Page number for pagination
- `limit` (optional): Number of items per page

## Payment Endpoints

### Process Payment

**POST** `/payments/process`

Process a loan payment.

**Headers:** `Authorization: Bearer <token>`

**Request Body:**
```json
{
  "loanId": "loan-uuid",
  "amount": 1500.00,
  "paymentMethod": "eft",
  "reference": "Payment reference"
}
```

## User Profile Endpoints

### Get Profile

**GET** `/user/profile`

Get user's complete profile information.

**Headers:** `Authorization: Bearer <token>`

### Update Profile

**PUT** `/user/profile`

Update user profile information.

**Headers:** `Authorization: Bearer <token>`

**Request Body:**
```json
{
  "firstName": "John",
  "lastName": "Doe",
  "phoneNumber": "0821234567",
  "address": {
    "streetAddress": "456 New Street",
    "suburb": "Mabopane",
    "city": "Pretoria",
    "province": "Gauteng",
    "postalCode": "0190"
  },
  "employment": {
    "monthlyIncome": 16000,
    "jobTitle": "Senior Developer"
  }
}
```

## Admin Endpoints

### Get Applications

**GET** `/admin/applications`

Get all loan applications for review (Admin/Loan Officer only).

**Headers:** `Authorization: Bearer <token>`

**Query Parameters:**
- `status`: Filter by status (pending, under_review, approved, rejected)
- `search`: Search by application number or customer details
- `page`: Page number
- `limit`: Items per page
- `sortBy`: Sort field
- `sortOrder`: Sort direction (asc, desc)

### Review Application

**POST** `/admin/applications`

Approve or reject a loan application (Admin/Loan Officer only).

**Headers:** `Authorization: Bearer <token>`

**Request Body:**
```json
{
  "applicationId": "application-uuid",
  "decision": "approve",
  "approvedAmount": 5000,
  "interestRate": 0.18,
  "notes": "Application approved based on affordability assessment"
}
```

## Error Codes

- `400` - Bad Request: Invalid request data
- `401` - Unauthorized: Invalid or missing authentication
- `403` - Forbidden: Insufficient permissions
- `404` - Not Found: Resource not found
- `422` - Validation Error: Request validation failed
- `429` - Too Many Requests: Rate limit exceeded
- `500` - Internal Server Error: Server error

## Rate Limiting

API endpoints are rate limited to prevent abuse:

- Authentication endpoints: 5 requests per 15 minutes per IP
- General endpoints: 100 requests per 15 minutes per user
- Payment endpoints: 10 requests per hour per user

## Data Validation

### South African ID Number
- Must be exactly 13 digits
- Must pass Luhn algorithm validation

### Phone Numbers
- Must be valid South African format
- Accepts formats: 0821234567, +27821234567

### Loan Amounts
- Minimum: R1,000
- Maximum: R15,000

### Repayment Terms
- Minimum: 1 month
- Maximum: 3 months

### Interest Rate
- Standard rate: 18% per annum
- No hidden fees or charges

## Security Features

- JWT token authentication
- Password hashing with bcrypt
- Input sanitization
- SQL injection prevention
- Rate limiting
- CORS protection
- Request logging and monitoring

## Development Setup

1. Copy `.env.example` to `.env` and configure variables
2. Set up PostgreSQL database
3. Run database migrations: `npm run db:migrate`
4. Start development server: `npm run dev`

## Testing

Use tools like Postman or curl to test API endpoints:

```bash
# Register a new user
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"firstName":"John","lastName":"Doe",...}'

# Login
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"john@example.com","password":"password"}'

# Apply for loan (with token)
curl -X POST http://localhost:3000/api/loans/apply \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <token>" \
  -d '{"requestedAmount":5000,...}'
```
