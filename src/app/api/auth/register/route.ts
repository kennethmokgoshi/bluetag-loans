import { NextRequest } from 'next/server';
import { z } from 'zod';
import { db } from '@/lib/database';
import { users, userAddresses, userEmployment } from '@/lib/schema';
import {
  withErrorHandling,
  validateRequest,
  successResponse,
  errorResponse,
  hashPassword,
  generateToken,
  validateSAIdNumber,
  validateSAPhoneNumber,
  validateEmail,
  sanitizeInput,
  logApiRequest,
  rateLimit,
} from '@/lib/api-utils';
import { eq } from 'drizzle-orm';

// Registration schema
const registerSchema = z.object({
  // Personal Information
  firstName: z.string().min(2, 'First name must be at least 2 characters').max(50),
  lastName: z.string().min(2, 'Last name must be at least 2 characters').max(50),
  email: z.string().email('Invalid email address'),
  phoneNumber: z.string().min(10, 'Phone number must be at least 10 digits'),
  idNumber: z.string().length(13, 'ID number must be exactly 13 digits'),
  dateOfBirth: z.string().refine((date) => {
    const birthDate = new Date(date);
    const today = new Date();
    const age = today.getFullYear() - birthDate.getFullYear();
    return age >= 18 && age <= 100;
  }, 'You must be between 18 and 100 years old'),
  password: z.string()
    .min(8, 'Password must be at least 8 characters')
    .regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/, 'Password must contain at least one uppercase letter, one lowercase letter, and one number'),
  confirmPassword: z.string(),
  
  // Address Information
  address: z.object({
    streetAddress: z.string().min(5, 'Street address is required'),
    suburb: z.string().min(2, 'Suburb is required'),
    city: z.string().min(2, 'City is required'),
    province: z.string().min(2, 'Province is required'),
    postalCode: z.string().min(4, 'Postal code is required'),
  }),
  
  // Employment Information
  employment: z.object({
    employmentType: z.enum(['employed', 'self_employed', 'pensioner']),
    employerName: z.string().min(2, 'Employer name is required').optional(),
    jobTitle: z.string().min(2, 'Job title is required').optional(),
    monthlyIncome: z.number().min(3000, 'Minimum monthly income is R3,000'),
    employmentStartDate: z.string().optional(),
    workPhoneNumber: z.string().optional(),
    additionalIncome: z.number().min(0).optional(),
    additionalIncomeSource: z.string().optional(),
  }),
  
  // Terms and conditions
  acceptTerms: z.boolean().refine(val => val === true, 'You must accept the terms and conditions'),
  acceptPrivacy: z.boolean().refine(val => val === true, 'You must accept the privacy policy'),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
});

async function registerHandler(request: NextRequest) {
  logApiRequest(request);
  
  // Rate limiting
  const ip = request.headers.get('x-forwarded-for') || request.headers.get('x-real-ip') || 'unknown';
  const rateLimiter = rateLimit(5, 15 * 60 * 1000); // 5 requests per 15 minutes
  
  if (!rateLimiter(ip)) {
    return errorResponse('Too many registration attempts. Please try again later.', 429);
  }

  // Validate request
  const data = await validateRequest(request, registerSchema);

  // Additional validations
  if (!validateEmail(data.email)) {
    return errorResponse('Invalid email format');
  }

  if (!validateSAIdNumber(data.idNumber)) {
    return errorResponse('Invalid South African ID number');
  }

  if (!validateSAPhoneNumber(data.phoneNumber)) {
    return errorResponse('Invalid South African phone number');
  }

  // Check if user already exists
  const existingUser = await db.select()
    .from(users)
    .where(eq(users.email, data.email.toLowerCase()))
    .limit(1);

  if (existingUser.length > 0) {
    return errorResponse('User with this email already exists');
  }

  // Check if ID number already exists
  const existingIdUser = await db.select()
    .from(users)
    .where(eq(users.idNumber, data.idNumber))
    .limit(1);

  if (existingIdUser.length > 0) {
    return errorResponse('User with this ID number already exists');
  }

  try {
    // Hash password
    const passwordHash = await hashPassword(data.password);

    // Create user
    const newUser = await db.insert(users).values({
      firstName: sanitizeInput(data.firstName),
      lastName: sanitizeInput(data.lastName),
      email: data.email.toLowerCase(),
      phoneNumber: data.phoneNumber.replace(/\D/g, ''), // Remove non-digits
      idNumber: data.idNumber,
      dateOfBirth: new Date(data.dateOfBirth),
      passwordHash,
      role: 'customer',
      isActive: true,
      isVerified: false,
    }).returning();

    const userId = newUser[0].id;

    // Create address
    await db.insert(userAddresses).values({
      userId,
      type: 'residential',
      streetAddress: sanitizeInput(data.address.streetAddress),
      suburb: sanitizeInput(data.address.suburb),
      city: sanitizeInput(data.address.city),
      province: sanitizeInput(data.address.province),
      postalCode: data.address.postalCode,
      country: 'South Africa',
      isPrimary: true,
    });

    // Create employment record
    await db.insert(userEmployment).values({
      userId,
      employmentType: data.employment.employmentType,
      employerName: data.employment.employerName ? sanitizeInput(data.employment.employerName) : null,
      jobTitle: data.employment.jobTitle ? sanitizeInput(data.employment.jobTitle) : null,
      monthlyIncome: data.employment.monthlyIncome.toString(),
      employmentStartDate: data.employment.employmentStartDate ? new Date(data.employment.employmentStartDate) : null,
      workPhoneNumber: data.employment.workPhoneNumber || null,
      additionalIncome: (data.employment.additionalIncome || 0).toString(),
      additionalIncomeSource: data.employment.additionalIncomeSource || null,
    });

    // Generate JWT token
    const token = generateToken({
      userId: userId,
      email: data.email.toLowerCase(),
      role: 'customer',
    });

    // Return success response (excluding sensitive data)
    const userResponse = {
      id: newUser[0].id,
      firstName: newUser[0].firstName,
      lastName: newUser[0].lastName,
      email: newUser[0].email,
      phoneNumber: newUser[0].phoneNumber,
      role: newUser[0].role,
      isVerified: newUser[0].isVerified,
      createdAt: newUser[0].createdAt,
    };

    return successResponse({
      user: userResponse,
      token,
    }, 'Registration successful');

  } catch (error) {
    console.error('Registration error:', error);
    return errorResponse('Registration failed. Please try again.');
  }
}

export const POST = withErrorHandling(registerHandler);
