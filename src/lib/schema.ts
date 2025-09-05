import { sqliteTable, text, integer, real } from 'drizzle-orm/sqlite-core';
import { relations } from 'drizzle-orm';

// Users table
export const users = sqliteTable('users', {
  id: text('id').primaryKey().$defaultFn(() => crypto.randomUUID()),
  email: text('email').notNull().unique(),
  passwordHash: text('password_hash').notNull(),
  firstName: text('first_name').notNull(),
  lastName: text('last_name').notNull(),
  phoneNumber: text('phone_number').notNull(),
  idNumber: text('id_number').notNull().unique(),
  dateOfBirth: text('date_of_birth').notNull(),
  role: text('role').default('customer').notNull(), // 'customer', 'admin', 'loan_officer', 'support'
  isActive: integer('is_active', { mode: 'boolean' }).default(true).notNull(),
  isVerified: integer('is_verified', { mode: 'boolean' }).default(false).notNull(),
  createdAt: text('created_at').$defaultFn(() => new Date().toISOString()).notNull(),
  updatedAt: text('updated_at').$defaultFn(() => new Date().toISOString()).notNull(),
});

// Loan applications table
export const loanApplications = sqliteTable('loan_applications', {
  id: text('id').primaryKey().$defaultFn(() => crypto.randomUUID()),
  applicationNumber: text('application_number').notNull().unique(),
  userId: text('user_id').notNull(),
  requestedAmount: real('requested_amount').notNull(),
  loanPurpose: text('loan_purpose').notNull(),
  repaymentTerm: integer('repayment_term').notNull(), // in months
  status: text('status').default('pending').notNull(), // 'pending', 'under_review', 'approved', 'rejected', 'cancelled'
  submittedAt: text('submitted_at').$defaultFn(() => new Date().toISOString()).notNull(),
  reviewedAt: text('reviewed_at'),
  reviewedBy: text('reviewed_by'),
  approvedAmount: real('approved_amount'),
  interestRate: real('interest_rate'),
  rejectionReason: text('rejection_reason'),
  applicationData: text('application_data'), // JSON string
  createdAt: text('created_at').$defaultFn(() => new Date().toISOString()).notNull(),
  updatedAt: text('updated_at').$defaultFn(() => new Date().toISOString()).notNull(),
});

// Active loans table
export const loans = sqliteTable('loans', {
  id: text('id').primaryKey().$defaultFn(() => crypto.randomUUID()),
  loanNumber: text('loan_number').notNull().unique(),
  applicationId: text('application_id').notNull(),
  userId: text('user_id').notNull(),
  principalAmount: real('principal_amount').notNull(),
  interestRate: real('interest_rate').notNull(),
  termMonths: integer('term_months').notNull(),
  monthlyPayment: real('monthly_payment').notNull(),
  totalAmount: real('total_amount').notNull(),
  outstandingBalance: real('outstanding_balance').notNull(),
  status: text('status').default('active').notNull(), // 'active', 'completed', 'defaulted', 'written_off'
  disbursedAt: text('disbursed_at').notNull(),
  firstPaymentDate: text('first_payment_date').notNull(),
  maturityDate: text('maturity_date').notNull(),
  completedAt: text('completed_at'),
  loanOfficerId: text('loan_officer_id'),
  createdAt: text('created_at').$defaultFn(() => new Date().toISOString()).notNull(),
  updatedAt: text('updated_at').$defaultFn(() => new Date().toISOString()).notNull(),
});

// Payments table
export const payments = sqliteTable('payments', {
  id: text('id').primaryKey().$defaultFn(() => crypto.randomUUID()),
  loanId: text('loan_id').notNull(),
  userId: text('user_id').notNull(),
  amount: real('amount').notNull(),
  principalAmount: real('principal_amount').notNull(),
  interestAmount: real('interest_amount').notNull(),
  paymentDate: text('payment_date').notNull(),
  dueDate: text('due_date').notNull(),
  status: text('status').default('pending').notNull(), // 'pending', 'completed', 'failed', 'cancelled'
  paymentMethod: text('payment_method').notNull(), // 'debit_order', 'eft', 'card', 'cash'
  transactionReference: text('transaction_reference'),
  processedAt: text('processed_at'),
  createdAt: text('created_at').$defaultFn(() => new Date().toISOString()).notNull(),
  updatedAt: text('updated_at').$defaultFn(() => new Date().toISOString()).notNull(),
});

// System settings table
export const systemSettings = sqliteTable('system_settings', {
  id: text('id').primaryKey().$defaultFn(() => crypto.randomUUID()),
  key: text('key').notNull().unique(),
  value: text('value').notNull(),
  description: text('description'),
  category: text('category').notNull(),
  isActive: integer('is_active', { mode: 'boolean' }).default(true).notNull(),
  createdAt: text('created_at').$defaultFn(() => new Date().toISOString()).notNull(),
  updatedAt: text('updated_at').$defaultFn(() => new Date().toISOString()).notNull(),
});

// Relations
export const usersRelations = relations(users, ({ many }) => ({
  loanApplications: many(loanApplications),
  loans: many(loans),
  payments: many(payments),
}));

export const loanApplicationsRelations = relations(loanApplications, ({ one }) => ({
  user: one(users, {
    fields: [loanApplications.userId],
    references: [users.id],
  }),
}));

export const loansRelations = relations(loans, ({ one, many }) => ({
  user: one(users, {
    fields: [loans.userId],
    references: [users.id],
  }),
  application: one(loanApplications, {
    fields: [loans.applicationId],
    references: [loanApplications.id],
  }),
  payments: many(payments),
}));

export const paymentsRelations = relations(payments, ({ one }) => ({
  user: one(users, {
    fields: [payments.userId],
    references: [users.id],
  }),
  loan: one(loans, {
    fields: [payments.loanId],
    references: [loans.id],
  }),
}));
