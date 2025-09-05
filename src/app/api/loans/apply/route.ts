import { NextRequest } from 'next/server';
import { z } from 'zod';
import { db } from '@/lib/database';
import { loanApplications, users, userEmployment } from '@/lib/schema';
import {
  withErrorHandling,
  validateRequest,
  successResponse,
  errorResponse,
  authenticateRequest,
  generateReferenceNumber,
  logApiRequest,
} from '@/lib/api-utils';
import { eq } from 'drizzle-orm';

// Loan application schema
const loanApplicationSchema = z.object({
  requestedAmount: z.number()
    .min(1000, 'Minimum loan amount is R1,000')
    .max(15000, 'Maximum loan amount is R15,000'),
  loanPurpose: z.enum([
    'medical_emergency',
    'car_repairs',
    'home_repairs',
    'school_fees',
    'family_emergency',
    'utility_bills',
    'debt_consolidation',
    'other'
  ]),
  repaymentTerm: z.number()
    .min(1, 'Minimum repayment term is 1 month')
    .max(3, 'Maximum repayment term is 3 months'),
  otherPurpose: z.string().optional(),
  urgencyLevel: z.enum(['immediate', 'within_24h', 'within_week']).optional(),
  
  // Additional information
  monthlyExpenses: z.object({
    housing: z.number().min(0),
    transport: z.number().min(0),
    food: z.number().min(0),
    utilities: z.number().min(0),
    insurance: z.number().min(0),
    debt: z.number().min(0),
    other: z.number().min(0),
  }),
  
  // Bank details for disbursement
  bankDetails: z.object({
    bankName: z.string().min(2, 'Bank name is required'),
    accountNumber: z.string().min(8, 'Account number must be at least 8 digits'),
    branchCode: z.string().length(6, 'Branch code must be 6 digits'),
    accountType: z.enum(['savings', 'cheque']),
    accountHolderName: z.string().min(2, 'Account holder name is required'),
  }),
  
  // Consent and declarations
  consentCreditCheck: z.boolean().refine(val => val === true, 'Credit check consent is required'),
  consentDataProcessing: z.boolean().refine(val => val === true, 'Data processing consent is required'),
  declarationTruthfulness: z.boolean().refine(val => val === true, 'Declaration of truthfulness is required'),
});

// Affordability calculation
function calculateAffordability(monthlyIncome: number, monthlyExpenses: any): {
  disposableIncome: number;
  debtToIncomeRatio: number;
  maxAffordablePayment: number;
  isAffordable: boolean;
} {
  const totalExpenses = Object.values(monthlyExpenses).reduce((sum: number, expense: any) => sum + expense, 0);
  const disposableIncome = monthlyIncome - totalExpenses;
  const debtToIncomeRatio = (monthlyExpenses.debt / monthlyIncome) * 100;
  
  // Conservative affordability: max 30% of disposable income for new debt
  const maxAffordablePayment = disposableIncome * 0.3;
  
  // Affordability criteria
  const isAffordable = 
    disposableIncome >= 1000 && // Minimum R1,000 disposable income
    debtToIncomeRatio <= 40 && // Max 40% debt-to-income ratio
    maxAffordablePayment >= 500; // Minimum R500 payment capacity

  return {
    disposableIncome,
    debtToIncomeRatio,
    maxAffordablePayment,
    isAffordable,
  };
}

// Calculate loan terms
function calculateLoanTerms(principal: number, termMonths: number): {
  interestRate: number;
  monthlyPayment: number;
  totalAmount: number;
  totalInterest: number;
} {
  const annualRate = 0.18; // 18% annual interest rate
  const monthlyRate = annualRate / 12;
  
  // Calculate monthly payment using loan formula
  const monthlyPayment = principal * (monthlyRate * Math.pow(1 + monthlyRate, termMonths)) / 
                        (Math.pow(1 + monthlyRate, termMonths) - 1);
  
  const totalAmount = monthlyPayment * termMonths;
  const totalInterest = totalAmount - principal;

  return {
    interestRate: annualRate,
    monthlyPayment: Math.round(monthlyPayment * 100) / 100,
    totalAmount: Math.round(totalAmount * 100) / 100,
    totalInterest: Math.round(totalInterest * 100) / 100,
  };
}

async function applyForLoanHandler(request: NextRequest) {
  logApiRequest(request);
  
  // Authenticate user
  const user = await authenticateRequest(request);
  
  // Validate request
  const data = await validateRequest(request, loanApplicationSchema);

  try {
    // Get user's employment information
    const employmentResult = await db.select()
      .from(userEmployment)
      .where(eq(userEmployment.userId, user.id))
      .limit(1);

    if (employmentResult.length === 0) {
      return errorResponse('Employment information not found. Please update your profile.');
    }

    const employment = employmentResult[0];
    const monthlyIncome = parseFloat(employment.monthlyIncome);

    // Check for existing pending applications
    const existingApplication = await db.select()
      .from(loanApplications)
      .where(eq(loanApplications.userId, user.id))
      .limit(1);

    // Allow only one pending application at a time
    const pendingStatuses = ['pending', 'under_review'];
    const hasPendingApplication = existingApplication.some(app => 
      pendingStatuses.includes(app.status)
    );

    if (hasPendingApplication) {
      return errorResponse('You already have a pending loan application. Please wait for it to be processed.');
    }

    // Calculate affordability
    const affordability = calculateAffordability(monthlyIncome, data.monthlyExpenses);
    
    if (!affordability.isAffordable) {
      return errorResponse('Based on your income and expenses, you may not qualify for this loan amount. Please contact us to discuss options.');
    }

    // Calculate loan terms
    const loanTerms = calculateLoanTerms(data.requestedAmount, data.repaymentTerm);
    
    // Check if monthly payment is affordable
    if (loanTerms.monthlyPayment > affordability.maxAffordablePayment) {
      return errorResponse(`The monthly payment of R${loanTerms.monthlyPayment} exceeds your affordable payment capacity of R${affordability.maxAffordablePayment.toFixed(2)}.`);
    }

    // Generate application number
    const applicationNumber = generateReferenceNumber('APP');

    // Create loan application
    const applicationData = {
      personalInfo: {
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        phoneNumber: user.phoneNumber,
        idNumber: user.idNumber,
      },
      loanDetails: {
        requestedAmount: data.requestedAmount,
        loanPurpose: data.loanPurpose,
        otherPurpose: data.otherPurpose,
        repaymentTerm: data.repaymentTerm,
        urgencyLevel: data.urgencyLevel,
      },
      financialInfo: {
        monthlyIncome: monthlyIncome,
        monthlyExpenses: data.monthlyExpenses,
        employmentType: employment.employmentType,
        employerName: employment.employerName,
      },
      bankDetails: data.bankDetails,
      calculatedTerms: loanTerms,
      consent: {
        creditCheck: data.consentCreditCheck,
        dataProcessing: data.consentDataProcessing,
        truthfulness: data.declarationTruthfulness,
      },
      submittedAt: new Date().toISOString(),
    };

    const newApplication = await db.insert(loanApplications).values({
      applicationNumber,
      userId: user.id,
      requestedAmount: data.requestedAmount.toString(),
      loanPurpose: data.loanPurpose,
      repaymentTerm: data.repaymentTerm,
      status: 'pending',
      applicationData,
      affordabilityData: affordability,
      submittedAt: new Date(),
    }).returning();

    // Return success response
    return successResponse({
      applicationId: newApplication[0].id,
      applicationNumber: newApplication[0].applicationNumber,
      status: newApplication[0].status,
      requestedAmount: data.requestedAmount,
      calculatedTerms: loanTerms,
      affordabilityAssessment: {
        disposableIncome: affordability.disposableIncome,
        maxAffordablePayment: affordability.maxAffordablePayment,
        isAffordable: affordability.isAffordable,
      },
      submittedAt: newApplication[0].submittedAt,
      estimatedProcessingTime: '30 minutes during business hours',
    }, 'Loan application submitted successfully');

  } catch (error) {
    console.error('Loan application error:', error);
    return errorResponse('Failed to submit loan application. Please try again.');
  }
}

export const POST = withErrorHandling(applyForLoanHandler);
