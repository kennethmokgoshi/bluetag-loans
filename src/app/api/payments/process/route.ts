import { NextRequest } from 'next/server';
import { z } from 'zod';
import { db } from '@/lib/database';
import { payments, loans, paymentSchedules } from '@/lib/schema';
import {
  withErrorHandling,
  validateRequest,
  successResponse,
  errorResponse,
  authenticateRequest,
  generateReferenceNumber,
  logApiRequest,
} from '@/lib/api-utils';
import { eq, and } from 'drizzle-orm';

// Payment processing schema
const paymentSchema = z.object({
  loanId: z.string().uuid('Invalid loan ID'),
  amount: z.number().min(1, 'Payment amount must be greater than 0'),
  paymentMethod: z.enum(['debit_order', 'eft', 'card', 'cash']),
  reference: z.string().optional(),
  scheduledPaymentId: z.string().uuid().optional(), // For scheduled payments
});

// Mock payment gateway integration
async function processPaymentGateway(paymentData: any): Promise<{
  success: boolean;
  transactionId?: string;
  bankReference?: string;
  failureReason?: string;
}> {
  // Simulate payment processing delay
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  // Mock success rate (95% success for demo)
  const isSuccess = Math.random() > 0.05;
  
  if (isSuccess) {
    return {
      success: true,
      transactionId: `TXN-${Date.now()}-${Math.random().toString(36).substring(2, 8)}`,
      bankReference: `BNK-${Date.now()}`,
    };
  } else {
    const failureReasons = [
      'Insufficient funds',
      'Invalid account details',
      'Bank system unavailable',
      'Transaction declined by bank',
    ];
    return {
      success: false,
      failureReason: failureReasons[Math.floor(Math.random() * failureReasons.length)],
    };
  }
}

// Calculate payment allocation (principal vs interest)
function calculatePaymentAllocation(
  paymentAmount: number,
  outstandingBalance: number,
  interestRate: number,
  termMonths: number
): { principalAmount: number; interestAmount: number } {
  const monthlyInterestRate = interestRate / 12;
  const interestAmount = outstandingBalance * monthlyInterestRate;
  const principalAmount = Math.max(0, paymentAmount - interestAmount);
  
  return {
    principalAmount: Math.round(principalAmount * 100) / 100,
    interestAmount: Math.round(interestAmount * 100) / 100,
  };
}

async function processPaymentHandler(request: NextRequest) {
  logApiRequest(request);
  
  // Authenticate user
  const user = await authenticateRequest(request);
  
  // Validate request
  const data = await validateRequest(request, paymentSchema);

  try {
    // Get loan details
    const loanResult = await db.select()
      .from(loans)
      .where(and(
        eq(loans.id, data.loanId),
        eq(loans.userId, user.id)
      ))
      .limit(1);

    if (loanResult.length === 0) {
      return errorResponse('Loan not found or access denied');
    }

    const loan = loanResult[0];

    // Check if loan is active
    if (loan.status !== 'active') {
      return errorResponse('Cannot process payment for inactive loan');
    }

    // Check if payment amount is valid
    const outstandingBalance = parseFloat(loan.outstandingBalance);
    if (data.amount > outstandingBalance) {
      return errorResponse(`Payment amount cannot exceed outstanding balance of R${outstandingBalance}`);
    }

    // Calculate payment allocation
    const allocation = calculatePaymentAllocation(
      data.amount,
      outstandingBalance,
      parseFloat(loan.interestRate),
      loan.termMonths
    );

    // Generate payment reference
    const paymentNumber = generateReferenceNumber('PAY');

    // Create payment record
    const paymentData = {
      customerInfo: {
        userId: user.id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
      },
      loanInfo: {
        loanNumber: loan.loanNumber,
        outstandingBalance: outstandingBalance,
      },
      paymentDetails: {
        amount: data.amount,
        method: data.paymentMethod,
        reference: data.reference,
      },
      processedAt: new Date().toISOString(),
    };

    // Process payment through gateway
    const gatewayResult = await processPaymentGateway({
      amount: data.amount,
      method: data.paymentMethod,
      customerReference: data.reference,
      loanNumber: loan.loanNumber,
    });

    // Create payment record in database
    const newPayment = await db.insert(payments).values({
      paymentNumber,
      loanId: data.loanId,
      userId: user.id,
      amount: data.amount.toString(),
      principalAmount: allocation.principalAmount.toString(),
      interestAmount: allocation.interestAmount.toString(),
      paymentMethod: data.paymentMethod,
      status: gatewayResult.success ? 'completed' : 'failed',
      scheduledDate: new Date(),
      processedDate: gatewayResult.success ? new Date() : null,
      reference: data.reference || paymentNumber,
      bankReference: gatewayResult.bankReference,
      failureReason: gatewayResult.failureReason,
      paymentData,
    }).returning();

    if (gatewayResult.success) {
      // Update loan outstanding balance
      const newOutstandingBalance = outstandingBalance - allocation.principalAmount;
      
      await db.update(loans)
        .set({
          outstandingBalance: newOutstandingBalance.toString(),
          status: newOutstandingBalance <= 0 ? 'completed' : 'active',
          completedAt: newOutstandingBalance <= 0 ? new Date() : null,
          updatedAt: new Date(),
        })
        .where(eq(loans.id, data.loanId));

      // Update payment schedule if this was a scheduled payment
      if (data.scheduledPaymentId) {
        await db.update(paymentSchedules)
          .set({
            isPaid: true,
            paidDate: new Date(),
            paymentId: newPayment[0].id,
            updatedAt: new Date(),
          })
          .where(eq(paymentSchedules.id, data.scheduledPaymentId));
      }

      // Return success response
      return successResponse({
        paymentId: newPayment[0].id,
        paymentNumber: newPayment[0].paymentNumber,
        status: 'completed',
        amount: data.amount,
        allocation: {
          principalAmount: allocation.principalAmount,
          interestAmount: allocation.interestAmount,
        },
        transactionId: gatewayResult.transactionId,
        bankReference: gatewayResult.bankReference,
        processedDate: newPayment[0].processedDate,
        newOutstandingBalance: newOutstandingBalance,
        loanStatus: newOutstandingBalance <= 0 ? 'completed' : 'active',
      }, 'Payment processed successfully');

    } else {
      // Return failure response
      return errorResponse(`Payment failed: ${gatewayResult.failureReason}`, 402);
    }

  } catch (error) {
    console.error('Payment processing error:', error);
    return errorResponse('Failed to process payment. Please try again.');
  }
}

export const POST = withErrorHandling(processPaymentHandler);
