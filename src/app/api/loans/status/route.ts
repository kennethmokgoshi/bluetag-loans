import { NextRequest } from 'next/server';
import { db } from '@/lib/database';
import { loanApplications, loans, payments, paymentSchedules } from '@/lib/schema';
import {
  withErrorHandling,
  successResponse,
  errorResponse,
  authenticateRequest,
  logApiRequest,
  getPaginationParams,
  createPaginationResponse,
} from '@/lib/api-utils';
import { eq, desc, and } from 'drizzle-orm';

async function getLoanStatusHandler(request: NextRequest) {
  logApiRequest(request);
  
  // Authenticate user
  const user = await authenticateRequest(request);
  
  try {
    // Get pagination parameters
    const { page, limit, offset } = getPaginationParams(request);

    // Get user's loan applications
    const applications = await db.select({
      id: loanApplications.id,
      applicationNumber: loanApplications.applicationNumber,
      requestedAmount: loanApplications.requestedAmount,
      loanPurpose: loanApplications.loanPurpose,
      repaymentTerm: loanApplications.repaymentTerm,
      status: loanApplications.status,
      submittedAt: loanApplications.submittedAt,
      reviewedAt: loanApplications.reviewedAt,
      approvedAmount: loanApplications.approvedAmount,
      interestRate: loanApplications.interestRate,
      rejectionReason: loanApplications.rejectionReason,
    })
    .from(loanApplications)
    .where(eq(loanApplications.userId, user.id))
    .orderBy(desc(loanApplications.submittedAt))
    .limit(limit)
    .offset(offset);

    // Get user's active loans
    const activeLoans = await db.select({
      id: loans.id,
      loanNumber: loans.loanNumber,
      principalAmount: loans.principalAmount,
      interestRate: loans.interestRate,
      termMonths: loans.termMonths,
      monthlyPayment: loans.monthlyPayment,
      totalAmount: loans.totalAmount,
      outstandingBalance: loans.outstandingBalance,
      status: loans.status,
      disbursedAt: loans.disbursedAt,
      firstPaymentDate: loans.firstPaymentDate,
      maturityDate: loans.maturityDate,
      completedAt: loans.completedAt,
    })
    .from(loans)
    .where(eq(loans.userId, user.id))
    .orderBy(desc(loans.disbursedAt));

    // Get payment history for active loans
    const loanIds = activeLoans.map(loan => loan.id);
    let paymentHistory = [];
    let upcomingPayments = [];

    if (loanIds.length > 0) {
      // Get recent payments
      paymentHistory = await db.select({
        id: payments.id,
        loanId: payments.loanId,
        amount: payments.amount,
        principalAmount: payments.principalAmount,
        interestAmount: payments.interestAmount,
        paymentMethod: payments.paymentMethod,
        status: payments.status,
        scheduledDate: payments.scheduledDate,
        processedDate: payments.processedDate,
        reference: payments.reference,
      })
      .from(payments)
      .where(eq(payments.userId, user.id))
      .orderBy(desc(payments.scheduledDate))
      .limit(10);

      // Get upcoming payment schedules
      upcomingPayments = await db.select({
        id: paymentSchedules.id,
        loanId: paymentSchedules.loanId,
        installmentNumber: paymentSchedules.installmentNumber,
        dueDate: paymentSchedules.dueDate,
        amount: paymentSchedules.amount,
        principalAmount: paymentSchedules.principalAmount,
        interestAmount: paymentSchedules.interestAmount,
        outstandingBalance: paymentSchedules.outstandingBalance,
        isPaid: paymentSchedules.isPaid,
        paidDate: paymentSchedules.paidDate,
      })
      .from(paymentSchedules)
      .where(
        and(
          eq(paymentSchedules.isPaid, false),
          // Add condition to check if loan belongs to user
        )
      )
      .orderBy(paymentSchedules.dueDate)
      .limit(5);
    }

    // Calculate summary statistics
    const totalApplications = applications.length;
    const totalActiveLoans = activeLoans.filter(loan => loan.status === 'active').length;
    const totalOutstanding = activeLoans
      .filter(loan => loan.status === 'active')
      .reduce((sum, loan) => sum + parseFloat(loan.outstandingBalance), 0);

    // Get next payment due
    const nextPayment = upcomingPayments.length > 0 ? upcomingPayments[0] : null;

    // Calculate account status
    const hasOverduePayments = upcomingPayments.some(payment => 
      new Date(payment.dueDate) < new Date() && !payment.isPaid
    );

    const accountStatus = hasOverduePayments ? 'overdue' : 
                         totalActiveLoans > 0 ? 'active' : 
                         'good_standing';

    const response = {
      summary: {
        totalApplications,
        totalActiveLoans,
        totalOutstanding: Math.round(totalOutstanding * 100) / 100,
        accountStatus,
        nextPaymentDue: nextPayment ? {
          amount: parseFloat(nextPayment.amount),
          dueDate: nextPayment.dueDate,
          installmentNumber: nextPayment.installmentNumber,
        } : null,
      },
      applications: applications.map(app => ({
        ...app,
        requestedAmount: parseFloat(app.requestedAmount),
        approvedAmount: app.approvedAmount ? parseFloat(app.approvedAmount) : null,
        interestRate: app.interestRate ? parseFloat(app.interestRate) : null,
      })),
      activeLoans: activeLoans.map(loan => ({
        ...loan,
        principalAmount: parseFloat(loan.principalAmount),
        interestRate: parseFloat(loan.interestRate),
        monthlyPayment: parseFloat(loan.monthlyPayment),
        totalAmount: parseFloat(loan.totalAmount),
        outstandingBalance: parseFloat(loan.outstandingBalance),
      })),
      recentPayments: paymentHistory.map(payment => ({
        ...payment,
        amount: parseFloat(payment.amount),
        principalAmount: parseFloat(payment.principalAmount),
        interestAmount: parseFloat(payment.interestAmount),
      })),
      upcomingPayments: upcomingPayments.map(payment => ({
        ...payment,
        amount: parseFloat(payment.amount),
        principalAmount: parseFloat(payment.principalAmount),
        interestAmount: parseFloat(payment.interestAmount),
        outstandingBalance: parseFloat(payment.outstandingBalance),
      })),
    };

    const pagination = createPaginationResponse(page, limit, totalApplications);

    return successResponse(response, 'Loan status retrieved successfully', pagination);

  } catch (error) {
    console.error('Get loan status error:', error);
    return errorResponse('Failed to retrieve loan status. Please try again.');
  }
}

export const GET = withErrorHandling(getLoanStatusHandler);
