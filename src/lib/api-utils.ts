import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import { db } from './database';
import { users } from './schema';
import { eq } from 'drizzle-orm';

// API Response types
export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
  pagination?: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

// Create standardized API responses
export function createApiResponse<T>(
  success: boolean,
  data?: T,
  message?: string,
  error?: string,
  pagination?: any
): ApiResponse<T> {
  return {
    success,
    ...(data !== undefined && { data }),
    ...(message && { message }),
    ...(error && { error }),
    ...(pagination && { pagination }),
  };
}

// Success response helper
export function successResponse<T>(data?: T, message?: string, pagination?: any) {
  return NextResponse.json(createApiResponse(true, data, message, undefined, pagination));
}

// Error response helper
export function errorResponse(error: string, status: number = 400) {
  return NextResponse.json(createApiResponse(false, undefined, undefined, error), { status });
}

// Validation error response
export function validationErrorResponse(errors: any) {
  return NextResponse.json(
    createApiResponse(false, undefined, undefined, 'Validation failed', errors),
    { status: 422 }
  );
}

// JWT utilities
const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || '7d';

export function generateToken(payload: any): string {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });
}

export function verifyToken(token: string): any {
  try {
    return jwt.verify(token, JWT_SECRET);
  } catch (error) {
    throw new Error('Invalid token');
  }
}

// Password utilities
export async function hashPassword(password: string): Promise<string> {
  const saltRounds = 12;
  return bcrypt.hash(password, saltRounds);
}

export async function comparePassword(password: string, hash: string): Promise<boolean> {
  return bcrypt.compare(password, hash);
}

// Authentication middleware
export async function authenticateRequest(request: NextRequest) {
  const authHeader = request.headers.get('authorization');
  
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    throw new Error('No valid authorization header');
  }

  const token = authHeader.substring(7);
  const decoded = verifyToken(token);
  
  // Get user from database
  const user = await db.select().from(users).where(eq(users.id, decoded.userId)).limit(1);
  
  if (!user.length || !user[0].isActive) {
    throw new Error('User not found or inactive');
  }

  return user[0];
}

// Role-based authorization
export function requireRole(allowedRoles: string[]) {
  return (user: any) => {
    if (!allowedRoles.includes(user.role)) {
      throw new Error('Insufficient permissions');
    }
    return true;
  };
}

// Request validation using Zod
export async function validateRequest<T>(
  request: NextRequest,
  schema: z.ZodSchema<T>
): Promise<T> {
  try {
    const body = await request.json();
    return schema.parse(body);
  } catch (error) {
    if (error instanceof z.ZodError) {
      throw new Error(`Validation error: ${error.errors.map(e => e.message).join(', ')}`);
    }
    throw new Error('Invalid request body');
  }
}

// Pagination utilities
export interface PaginationParams {
  page: number;
  limit: number;
  offset: number;
}

export function getPaginationParams(request: NextRequest): PaginationParams {
  const url = new URL(request.url);
  const page = Math.max(1, parseInt(url.searchParams.get('page') || '1'));
  const limit = Math.min(100, Math.max(1, parseInt(url.searchParams.get('limit') || '10')));
  const offset = (page - 1) * limit;

  return { page, limit, offset };
}

export function createPaginationResponse(page: number, limit: number, total: number) {
  return {
    page,
    limit,
    total,
    totalPages: Math.ceil(total / limit),
  };
}

// Error handling wrapper
export function withErrorHandling(handler: Function) {
  return async (request: NextRequest, context?: any) => {
    try {
      return await handler(request, context);
    } catch (error) {
      console.error('API Error:', error);
      
      if (error.message.includes('Validation')) {
        return errorResponse(error.message, 422);
      }
      
      if (error.message.includes('authorization') || error.message.includes('token')) {
        return errorResponse('Unauthorized', 401);
      }
      
      if (error.message.includes('permissions')) {
        return errorResponse('Forbidden', 403);
      }
      
      if (error.message.includes('not found')) {
        return errorResponse('Resource not found', 404);
      }
      
      return errorResponse('Internal server error', 500);
    }
  };
}

// Rate limiting (simple in-memory implementation)
const rateLimitMap = new Map<string, { count: number; resetTime: number }>();

export function rateLimit(maxRequests: number = 100, windowMs: number = 15 * 60 * 1000) {
  return (identifier: string): boolean => {
    const now = Date.now();
    const windowStart = now - windowMs;
    
    // Clean up old entries
    for (const [key, value] of rateLimitMap.entries()) {
      if (value.resetTime < windowStart) {
        rateLimitMap.delete(key);
      }
    }
    
    const current = rateLimitMap.get(identifier);
    
    if (!current) {
      rateLimitMap.set(identifier, { count: 1, resetTime: now });
      return true;
    }
    
    if (current.resetTime < windowStart) {
      rateLimitMap.set(identifier, { count: 1, resetTime: now });
      return true;
    }
    
    if (current.count >= maxRequests) {
      return false;
    }
    
    current.count++;
    return true;
  };
}

// Generate unique reference numbers
export function generateReferenceNumber(prefix: string): string {
  const timestamp = Date.now().toString(36);
  const random = Math.random().toString(36).substring(2, 8);
  return `${prefix}-${timestamp}-${random}`.toUpperCase();
}

// South African ID number validation
export function validateSAIdNumber(idNumber: string): boolean {
  if (!/^\d{13}$/.test(idNumber)) {
    return false;
  }

  // Luhn algorithm check
  let sum = 0;
  for (let i = 0; i < 12; i++) {
    let digit = parseInt(idNumber[i]);
    if (i % 2 === 1) {
      digit *= 2;
      if (digit > 9) {
        digit = Math.floor(digit / 10) + (digit % 10);
      }
    }
    sum += digit;
  }

  const checkDigit = (10 - (sum % 10)) % 10;
  return checkDigit === parseInt(idNumber[12]);
}

// Phone number validation (South African format)
export function validateSAPhoneNumber(phoneNumber: string): boolean {
  // Remove all non-digit characters
  const cleaned = phoneNumber.replace(/\D/g, '');
  
  // Check for valid SA mobile numbers
  return /^(27|0)[6-8]\d{8}$/.test(cleaned);
}

// Email validation
export function validateEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

// Sanitize input
export function sanitizeInput(input: string): string {
  return input.trim().replace(/[<>]/g, '');
}

// Log API requests
export function logApiRequest(request: NextRequest, user?: any) {
  const timestamp = new Date().toISOString();
  const method = request.method;
  const url = request.url;
  const userAgent = request.headers.get('user-agent');
  const ip = request.headers.get('x-forwarded-for') || request.headers.get('x-real-ip');
  
  console.log(`[${timestamp}] ${method} ${url} - User: ${user?.id || 'Anonymous'} - IP: ${ip} - UA: ${userAgent}`);
}
