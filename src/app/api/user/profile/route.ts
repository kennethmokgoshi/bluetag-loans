import { NextRequest } from 'next/server';
import { z } from 'zod';
import { db } from '@/lib/database';
import { users, userAddresses, userEmployment, userBankDetails } from '@/lib/schema';
import {
  withErrorHandling,
  validateRequest,
  successResponse,
  errorResponse,
  authenticateRequest,
  logApiRequest,
  validateSAPhoneNumber,
  sanitizeInput,
} from '@/lib/api-utils';
import { eq } from 'drizzle-orm';

// Profile update schema
const updateProfileSchema = z.object({
  firstName: z.string().min(2).max(50).optional(),
  lastName: z.string().min(2).max(50).optional(),
  phoneNumber: z.string().min(10).optional(),
  
  address: z.object({
    streetAddress: z.string().min(5),
    suburb: z.string().min(2),
    city: z.string().min(2),
    province: z.string().min(2),
    postalCode: z.string().min(4),
  }).optional(),
  
  employment: z.object({
    employmentType: z.enum(['employed', 'self_employed', 'pensioner']).optional(),
    employerName: z.string().min(2).optional(),
    jobTitle: z.string().min(2).optional(),
    monthlyIncome: z.number().min(3000).optional(),
    employmentStartDate: z.string().optional(),
    workPhoneNumber: z.string().optional(),
    additionalIncome: z.number().min(0).optional(),
    additionalIncomeSource: z.string().optional(),
  }).optional(),
  
  bankDetails: z.object({
    bankName: z.string().min(2),
    accountNumber: z.string().min(8),
    branchCode: z.string().length(6),
    accountType: z.enum(['savings', 'cheque']),
    accountHolderName: z.string().min(2),
  }).optional(),
});

// Get profile handler
async function getProfileHandler(request: NextRequest) {
  logApiRequest(request);
  
  // Authenticate user
  const user = await authenticateRequest(request);
  
  try {
    // Get user's address
    const addressResult = await db.select()
      .from(userAddresses)
      .where(eq(userAddresses.userId, user.id))
      .limit(1);

    // Get user's employment
    const employmentResult = await db.select()
      .from(userEmployment)
      .where(eq(userEmployment.userId, user.id))
      .limit(1);

    // Get user's bank details
    const bankDetailsResult = await db.select()
      .from(userBankDetails)
      .where(eq(userBankDetails.userId, user.id))
      .limit(1);

    const profile = {
      personal: {
        id: user.id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        phoneNumber: user.phoneNumber,
        idNumber: user.idNumber,
        dateOfBirth: user.dateOfBirth,
        isVerified: user.isVerified,
        createdAt: user.createdAt,
        lastLoginAt: user.lastLoginAt,
      },
      address: addressResult.length > 0 ? {
        streetAddress: addressResult[0].streetAddress,
        suburb: addressResult[0].suburb,
        city: addressResult[0].city,
        province: addressResult[0].province,
        postalCode: addressResult[0].postalCode,
        country: addressResult[0].country,
      } : null,
      employment: employmentResult.length > 0 ? {
        employmentType: employmentResult[0].employmentType,
        employerName: employmentResult[0].employerName,
        jobTitle: employmentResult[0].jobTitle,
        monthlyIncome: parseFloat(employmentResult[0].monthlyIncome),
        employmentStartDate: employmentResult[0].employmentStartDate,
        workPhoneNumber: employmentResult[0].workPhoneNumber,
        additionalIncome: parseFloat(employmentResult[0].additionalIncome || '0'),
        additionalIncomeSource: employmentResult[0].additionalIncomeSource,
      } : null,
      bankDetails: bankDetailsResult.length > 0 ? {
        bankName: bankDetailsResult[0].bankName,
        accountNumber: bankDetailsResult[0].accountNumber,
        branchCode: bankDetailsResult[0].branchCode,
        accountType: bankDetailsResult[0].accountType,
        accountHolderName: bankDetailsResult[0].accountHolderName,
        isVerified: bankDetailsResult[0].isVerified,
      } : null,
    };

    return successResponse(profile, 'Profile retrieved successfully');

  } catch (error) {
    console.error('Get profile error:', error);
    return errorResponse('Failed to retrieve profile');
  }
}

// Update profile handler
async function updateProfileHandler(request: NextRequest) {
  logApiRequest(request);
  
  // Authenticate user
  const user = await authenticateRequest(request);
  
  // Validate request
  const data = await validateRequest(request, updateProfileSchema);

  try {
    // Update personal information
    if (data.firstName || data.lastName || data.phoneNumber) {
      const updateData: any = {};
      
      if (data.firstName) {
        updateData.firstName = sanitizeInput(data.firstName);
      }
      
      if (data.lastName) {
        updateData.lastName = sanitizeInput(data.lastName);
      }
      
      if (data.phoneNumber) {
        if (!validateSAPhoneNumber(data.phoneNumber)) {
          return errorResponse('Invalid South African phone number');
        }
        updateData.phoneNumber = data.phoneNumber.replace(/\D/g, '');
      }
      
      updateData.updatedAt = new Date();
      
      await db.update(users)
        .set(updateData)
        .where(eq(users.id, user.id));
    }

    // Update address
    if (data.address) {
      const addressExists = await db.select()
        .from(userAddresses)
        .where(eq(userAddresses.userId, user.id))
        .limit(1);

      const addressData = {
        streetAddress: sanitizeInput(data.address.streetAddress),
        suburb: sanitizeInput(data.address.suburb),
        city: sanitizeInput(data.address.city),
        province: sanitizeInput(data.address.province),
        postalCode: data.address.postalCode,
        updatedAt: new Date(),
      };

      if (addressExists.length > 0) {
        await db.update(userAddresses)
          .set(addressData)
          .where(eq(userAddresses.userId, user.id));
      } else {
        await db.insert(userAddresses).values({
          userId: user.id,
          type: 'residential',
          ...addressData,
          country: 'South Africa',
          isPrimary: true,
        });
      }
    }

    // Update employment
    if (data.employment) {
      const employmentExists = await db.select()
        .from(userEmployment)
        .where(eq(userEmployment.userId, user.id))
        .limit(1);

      const employmentData: any = {
        updatedAt: new Date(),
      };

      if (data.employment.employmentType) {
        employmentData.employmentType = data.employment.employmentType;
      }
      
      if (data.employment.employerName) {
        employmentData.employerName = sanitizeInput(data.employment.employerName);
      }
      
      if (data.employment.jobTitle) {
        employmentData.jobTitle = sanitizeInput(data.employment.jobTitle);
      }
      
      if (data.employment.monthlyIncome) {
        employmentData.monthlyIncome = data.employment.monthlyIncome.toString();
      }
      
      if (data.employment.employmentStartDate) {
        employmentData.employmentStartDate = new Date(data.employment.employmentStartDate);
      }
      
      if (data.employment.workPhoneNumber) {
        employmentData.workPhoneNumber = data.employment.workPhoneNumber;
      }
      
      if (data.employment.additionalIncome !== undefined) {
        employmentData.additionalIncome = data.employment.additionalIncome.toString();
      }
      
      if (data.employment.additionalIncomeSource) {
        employmentData.additionalIncomeSource = data.employment.additionalIncomeSource;
      }

      if (employmentExists.length > 0) {
        await db.update(userEmployment)
          .set(employmentData)
          .where(eq(userEmployment.userId, user.id));
      } else {
        await db.insert(userEmployment).values({
          userId: user.id,
          ...employmentData,
          monthlyIncome: data.employment.monthlyIncome?.toString() || '0',
          employmentType: data.employment.employmentType || 'employed',
        });
      }
    }

    // Update bank details
    if (data.bankDetails) {
      const bankDetailsExists = await db.select()
        .from(userBankDetails)
        .where(eq(userBankDetails.userId, user.id))
        .limit(1);

      const bankData = {
        bankName: sanitizeInput(data.bankDetails.bankName),
        accountNumber: data.bankDetails.accountNumber,
        branchCode: data.bankDetails.branchCode,
        accountType: data.bankDetails.accountType,
        accountHolderName: sanitizeInput(data.bankDetails.accountHolderName),
        isVerified: false, // Reset verification when details change
        updatedAt: new Date(),
      };

      if (bankDetailsExists.length > 0) {
        await db.update(userBankDetails)
          .set(bankData)
          .where(eq(userBankDetails.userId, user.id));
      } else {
        await db.insert(userBankDetails).values({
          userId: user.id,
          ...bankData,
          isActive: true,
        });
      }
    }

    return successResponse(null, 'Profile updated successfully');

  } catch (error) {
    console.error('Update profile error:', error);
    return errorResponse('Failed to update profile');
  }
}

export const GET = withErrorHandling(getProfileHandler);
export const PUT = withErrorHandling(updateProfileHandler);
