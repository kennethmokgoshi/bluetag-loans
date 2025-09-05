import { NextRequest } from 'next/server';
import { z } from 'zod';
import { db } from '@/lib/database';
import { users } from '@/lib/schema';
import {
  withErrorHandling,
  validateRequest,
  successResponse,
  errorResponse,
  comparePassword,
  generateToken,
  logApiRequest,
  rateLimit,
} from '@/lib/api-utils';
import { eq } from 'drizzle-orm';

// Login schema
const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(1, 'Password is required'),
  rememberMe: z.boolean().optional(),
});

async function loginHandler(request: NextRequest) {
  logApiRequest(request);
  
  // Rate limiting
  const ip = request.headers.get('x-forwarded-for') || request.headers.get('x-real-ip') || 'unknown';
  const rateLimiter = rateLimit(10, 15 * 60 * 1000); // 10 attempts per 15 minutes
  
  if (!rateLimiter(ip)) {
    return errorResponse('Too many login attempts. Please try again later.', 429);
  }

  // Validate request
  const data = await validateRequest(request, loginSchema);

  try {
    // Find user by email
    const userResult = await db.select()
      .from(users)
      .where(eq(users.email, data.email.toLowerCase()))
      .limit(1);

    if (userResult.length === 0) {
      return errorResponse('Invalid email or password', 401);
    }

    const user = userResult[0];

    // Check if user is active
    if (!user.isActive) {
      return errorResponse('Account is deactivated. Please contact support.', 401);
    }

    // Verify password
    const isPasswordValid = await comparePassword(data.password, user.passwordHash);
    
    if (!isPasswordValid) {
      return errorResponse('Invalid email or password', 401);
    }

    // Update last login time
    await db.update(users)
      .set({ lastLoginAt: new Date() })
      .where(eq(users.id, user.id));

    // Generate JWT token
    const tokenExpiry = data.rememberMe ? '30d' : '7d';
    const token = generateToken({
      userId: user.id,
      email: user.email,
      role: user.role,
    });

    // Return success response (excluding sensitive data)
    const userResponse = {
      id: user.id,
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
      phoneNumber: user.phoneNumber,
      role: user.role,
      isVerified: user.isVerified,
      lastLoginAt: user.lastLoginAt,
      createdAt: user.createdAt,
    };

    return successResponse({
      user: userResponse,
      token,
      expiresIn: tokenExpiry,
    }, 'Login successful');

  } catch (error) {
    console.error('Login error:', error);
    return errorResponse('Login failed. Please try again.');
  }
}

export const POST = withErrorHandling(loginHandler);
