import { NextRequest } from 'next/server';
import { z } from 'zod';
import { db } from '@/lib/database';
import { loanApplications, users, loans, paymentSchedules } from '@/lib/schema';
import {
  withErrorHandling,
  validateRequest,
  successResponse,
  errorResponse,
  authenticateRequest,
  requireRole,
  logApiRequest,
  getPaginationParams,
  createPaginationResponse,
  generateReferenceNumber,
} from '@/lib/api-utils';
import { eq, desc, like, and, or, count } from 'drizzle-orm';

// Application review schema
const reviewApplicationSchema = z.object({
  applicationId: z.string().uuid('Invalid application ID'),
  decision: z.enum(['approve', 'reject']),
  approvedAmount: z.number().min(1000).max(15000).optional(),
  interestRate: z.number().min(0.1).max(0.3).optional(),
  rejectionReason: z.string().min(10).optional(),
  notes: z.string().optional(),
});

// Get applications handler
async function getApplicationsHandler(request: NextRequest) {
  logApiRequest(request);
  
  // Authenticate and authorize
  const user = await authenticateRequest(request);
  requireRole(['admin', 'loan_officer'])(user);
  
  try {
    const { page, limit, offset } = getPaginationParams(request);
    const url = new URL(request.url);
    
    // Filter parameters
    const status = url.searchParams.get('status');
    const search = url.searchParams.get('search');
    const sortBy = url.searchParams.get('sortBy') || 'submittedAt';
    const sortOrder = url.searchParams.get('sortOrder') || 'desc';

    // Build where conditions
    let whereConditions = [];
    
    if (status && status !== 'all') {
      whereConditions.push(eq(loanApplications.status, status as any));
    }
    
    if (search) {
      whereConditions.push(
        or(
          like(loanApplications.applicationNumber, `%${search}%`),
          like(users.firstName, `%${search}%`),
          like(users.lastName, `%${search}%`),
          like(users.email, `%${search}%`)
        )
      );
    }

    // Get applications with user details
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
      applicationData: loanApplications.applicationData,
      creditCheckData: loanApplications.creditCheckData,
      affordabilityData: loanApplications.affordabilityData,
      // User details
      userId: users.id,
      firstName: users.firstName,
      lastName: users.lastName,
      email: users.email,
      phoneNumber: users.phoneNumber,
      idNumber: users.idNumber,
      isVerified: users.isVerified,
    })
    .from(loanApplications)
    .leftJoin(users, eq(loanApplications.userId, users.id))
    .where(whereConditions.length > 0 ? and(...whereConditions) : undefined)
    .orderBy(sortOrder === 'desc' ? desc(loanApplications[sortBy]) : loanApplications[sortBy])
    .limit(limit)
    .offset(offset);

    // Get total count for pagination
    const totalResult = await db.select({ count: count() })
      .from(loanApplications)
      .leftJoin(users, eq(loanApplications.userId, users.id))
      .where(whereConditions.length > 0 ? and(...whereConditions) : undefined);

    const total = totalResult[0].count;

    // Get summary statistics
    const summaryStats = await db.select({
      status: loanApplications.status,
      count: count(),
    })
    .from(loanApplications)
    .groupBy(loanApplications.status);

    const summary = {
      total: total,
      pending: summaryStats.find(s => s.status === 'pending')?.count || 0,
      under_review: summaryStats.find(s => s.status === 'under_review')?.count || 0,
      approved: summaryStats.find(s => s.status === 'approved')?.count || 0,
      rejected: summaryStats.find(s => s.status === 'rejected')?.count || 0,
    };

    const pagination = createPaginationResponse(page, limit, total);

    return successResponse({
      applications: applications.map(app => ({
        ...app,
        requestedAmount: parseFloat(app.requestedAmount),
        approvedAmount: app.approvedAmount ? parseFloat(app.approvedAmount) : null,
        interestRate: app.interestRate ? parseFloat(app.interestRate) : null,
        customer: {
          id: app.userId,
          firstName: app.firstName,
          lastName: app.lastName,
          email: app.email,
          phoneNumber: app.phoneNumber,
          idNumber: app.idNumber,
          isVerified: app.isVerified,
        },
      })),
      summary,
    }, 'Applications retrieved successfully', pagination);

  } catch (error) {
    console.error('Get applications error:', error);
    return errorResponse('Failed to retrieve applications');
  }
}

// Review application handler
async function reviewApplicationHandler(request: NextRequest) {
  logApiRequest(request);
  
  // Authenticate and authorize
  const user = await authenticateRequest(request);
  requireRole(['admin', 'loan_officer'])(user);
  
  // Validate request
  const data = await validateRequest(request, reviewApplicationSchema);

  try {
    // Get application details
    const applicationResult = await db.select()
      .from(loanApplications)
      .where(eq(loanApplications.id, data.applicationId))
      .limit(1);

    if (applicationResult.length === 0) {
      return errorResponse('Application not found');
    }

    const application = applicationResult[0];

    // Check if application can be reviewed
    if (!['pending', 'under_review'].includes(application.status)) {
      return errorResponse('Application has already been reviewed');
    }

    if (data.decision === 'approve') {
      // Validate approval data
      if (!data.approvedAmount || !data.interestRate) {
        return errorResponse('Approved amount and interest rate are required for approval');
      }

      // Update application status
      await db.update(loanApplications)
        .set({
          status: 'approved',
          reviewedAt: new Date(),
          reviewedBy: user.id,
          approvedAmount: data.approvedAmount.toString(),
          interestRate: data.interestRate.toString(),
          updatedAt: new Date(),
        })
        .where(eq(loanApplications.id, data.applicationId));

      // Create loan record
      const loanNumber = generateReferenceNumber('LOAN');
      const termMonths = application.repaymentTerm;
      const monthlyRate = data.interestRate / 12;
      
      // Calculate monthly payment
      const monthlyPayment = data.approvedAmount * 
        (monthlyRate * Math.pow(1 + monthlyRate, termMonths)) / 
        (Math.pow(1 + monthlyRate, termMonths) - 1);
      
      const totalAmount = monthlyPayment * termMonths;
      const disbursementDate = new Date();
      const firstPaymentDate = new Date(disbursementDate);
      firstPaymentDate.setMonth(firstPaymentDate.getMonth() + 1);
      
      const maturityDate = new Date(disbursementDate);
      maturityDate.setMonth(maturityDate.getMonth() + termMonths);

      const newLoan = await db.insert(loans).values({
        loanNumber,
        applicationId: data.applicationId,
        userId: application.userId,
        principalAmount: data.approvedAmount.toString(),
        interestRate: data.interestRate.toString(),
        termMonths,
        monthlyPayment: monthlyPayment.toString(),
        totalAmount: totalAmount.toString(),
        outstandingBalance: data.approvedAmount.toString(),
        status: 'active',
        disbursedAt: disbursementDate,
        firstPaymentDate,
        maturityDate,
        loanOfficerId: user.id,
      }).returning();

      // Create payment schedule
      const scheduleItems = [];
      let remainingBalance = data.approvedAmount;
      
      for (let i = 1; i <= termMonths; i++) {
        const dueDate = new Date(firstPaymentDate);
        dueDate.setMonth(dueDate.getMonth() + (i - 1));
        
        const interestAmount = remainingBalance * monthlyRate;
        const principalAmount = monthlyPayment - interestAmount;
        remainingBalance -= principalAmount;
        
        scheduleItems.push({
          loanId: newLoan[0].id,
          installmentNumber: i,
          dueDate,
          amount: monthlyPayment.toString(),
          principalAmount: principalAmount.toString(),
          interestAmount: interestAmount.toString(),
          outstandingBalance: Math.max(0, remainingBalance).toString(),
        });
      }

      await db.insert(paymentSchedules).values(scheduleItems);

      return successResponse({
        applicationId: data.applicationId,
        decision: 'approved',
        loanId: newLoan[0].id,
        loanNumber: newLoan[0].loanNumber,
        approvedAmount: data.approvedAmount,
        interestRate: data.interestRate,
        monthlyPayment: Math.round(monthlyPayment * 100) / 100,
        firstPaymentDate,
        maturityDate,
      }, 'Application approved and loan created successfully');

    } else {
      // Reject application
      if (!data.rejectionReason) {
        return errorResponse('Rejection reason is required');
      }

      await db.update(loanApplications)
        .set({
          status: 'rejected',
          reviewedAt: new Date(),
          reviewedBy: user.id,
          rejectionReason: data.rejectionReason,
          updatedAt: new Date(),
        })
        .where(eq(loanApplications.id, data.applicationId));

      return successResponse({
        applicationId: data.applicationId,
        decision: 'rejected',
        rejectionReason: data.rejectionReason,
      }, 'Application rejected successfully');
    }

  } catch (error) {
    console.error('Review application error:', error);
    return errorResponse('Failed to review application');
  }
}

export const GET = withErrorHandling(getApplicationsHandler);
export const POST = withErrorHandling(reviewApplicationHandler);
