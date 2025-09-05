// User and Authentication Types
export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  phone: string;
  idNumber: string;
  dateOfBirth: string;
  address: Address;
  employment: Employment;
  banking: BankingDetails;
  createdAt: string;
  updatedAt: string;
  isVerified: boolean;
  creditScore?: number;
  riskProfile: 'LOW' | 'MEDIUM' | 'HIGH';
}

export interface Address {
  street: string;
  suburb: string;
  city: string;
  province: string;
  postalCode: string;
  country: string;
}

export interface Employment {
  employer: string;
  position: string;
  monthlyIncome: number;
  employmentType: 'PERMANENT' | 'CONTRACT' | 'TEMPORARY' | 'SELF_EMPLOYED';
  startDate: string;
  payDay: number; // Day of month
}

export interface BankingDetails {
  bankName: string;
  accountType: 'SAVINGS' | 'CURRENT' | 'TRANSMISSION';
  accountNumber: string;
  branchCode: string;
}

// Loan Types
export interface LoanApplication {
  id: string;
  userId: string;
  amount: number;
  termMonths: number;
  purpose: LoanPurpose;
  status: ApplicationStatus;
  interestRate: number;
  monthlyPayment: number;
  totalPayment: number;
  applicationDate: string;
  approvalDate?: string;
  disbursementDate?: string;
  documents: Document[];
  notes: string[];
  riskAssessment?: RiskAssessment;
}

export type LoanPurpose = 
  | 'MEDICAL_EMERGENCY'
  | 'CAR_REPAIR'
  | 'HOME_REPAIR'
  | 'FAMILY_EMERGENCY'
  | 'DEBT_CONSOLIDATION'
  | 'OTHER';

export type ApplicationStatus = 
  | 'DRAFT'
  | 'SUBMITTED'
  | 'UNDER_REVIEW'
  | 'APPROVED'
  | 'REJECTED'
  | 'DISBURSED'
  | 'ACTIVE'
  | 'COMPLETED'
  | 'DEFAULTED';

export interface Document {
  id: string;
  type: DocumentType;
  fileName: string;
  fileUrl: string;
  uploadDate: string;
  verified: boolean;
}

export type DocumentType = 
  | 'ID_DOCUMENT'
  | 'PAYSLIP'
  | 'BANK_STATEMENT'
  | 'PROOF_OF_RESIDENCE'
  | 'EMPLOYMENT_LETTER';

export interface RiskAssessment {
  score: number;
  factors: RiskFactor[];
  recommendation: 'APPROVE' | 'REJECT' | 'MANUAL_REVIEW';
  assessmentDate: string;
}

export interface RiskFactor {
  factor: string;
  weight: number;
  score: number;
  description: string;
}

// Loan Calculator Types
export interface LoanCalculation {
  principal: number;
  interestRate: number;
  termMonths: number;
  monthlyPayment: number;
  totalPayment: number;
  totalInterest: number;
  effectiveRate: number;
}

export interface LoanProduct {
  id: string;
  name: string;
  description: string;
  minAmount: number;
  maxAmount: number;
  minTermMonths: number;
  maxTermMonths: number;
  baseInterestRate: number;
  fees: Fee[];
  eligibilityCriteria: string[];
  features: string[];
}

export interface Fee {
  type: 'INITIATION' | 'SERVICE' | 'ADMIN' | 'INSURANCE';
  name: string;
  amount?: number;
  percentage?: number;
  description: string;
}

// Payment Types
export interface Payment {
  id: string;
  loanId: string;
  amount: number;
  dueDate: string;
  paidDate?: string;
  status: PaymentStatus;
  paymentMethod?: PaymentMethod;
  reference?: string;
}

export type PaymentStatus = 'PENDING' | 'PAID' | 'OVERDUE' | 'FAILED';
export type PaymentMethod = 'DEBIT_ORDER' | 'EFT' | 'CASH' | 'CARD';

// Chat and Support Types
export interface ChatMessage {
  id: string;
  sessionId: string;
  sender: 'USER' | 'BOT' | 'AGENT';
  message: string;
  timestamp: string;
  metadata?: Record<string, any>;
}

export interface ChatSession {
  id: string;
  userId?: string;
  startTime: string;
  endTime?: string;
  messages: ChatMessage[];
  status: 'ACTIVE' | 'ENDED' | 'TRANSFERRED';
  assignedAgent?: string;
}

// Form Types
export interface PreQualificationForm {
  monthlyIncome: number;
  loanAmount: number;
  loanPurpose: LoanPurpose;
  employment: 'EMPLOYED' | 'SELF_EMPLOYED' | 'UNEMPLOYED';
}

export interface ApplicationForm extends PreQualificationForm {
  personalInfo: {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    idNumber: string;
    dateOfBirth: string;
  };
  address: Address;
  employment: Employment;
  banking: BankingDetails;
  loanDetails: {
    amount: number;
    termMonths: number;
    purpose: LoanPurpose;
    purposeDescription?: string;
  };
  consent: {
    creditCheck: boolean;
    termsAndConditions: boolean;
    privacyPolicy: boolean;
    marketing: boolean;
  };
}

// API Response Types
export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface PaginatedResponse<T> extends ApiResponse<T[]> {
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

// Component Props Types
export interface BaseComponentProps {
  className?: string;
  children?: React.ReactNode;
}

export interface ButtonProps extends BaseComponentProps {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  loading?: boolean;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
}

export interface InputProps extends BaseComponentProps {
  type?: string;
  placeholder?: string;
  value?: string;
  onChange?: (value: string) => void;
  error?: string;
  disabled?: boolean;
  required?: boolean;
}

// Analytics and Tracking Types
export interface AnalyticsEvent {
  event: string;
  properties?: Record<string, any>;
  userId?: string;
  timestamp?: string;
}

export interface UserBehavior {
  pageViews: number;
  timeOnSite: number;
  bounceRate: number;
  conversionEvents: string[];
  lastActivity: string;
}

// Notification Types
export interface Notification {
  id: string;
  userId: string;
  type: 'INFO' | 'SUCCESS' | 'WARNING' | 'ERROR';
  title: string;
  message: string;
  read: boolean;
  createdAt: string;
  actionUrl?: string;
}

// Settings and Configuration Types
export interface AppConfig {
  companyName: string;
  ncrNumber: string;
  contactInfo: {
    phone: string;
    email: string;
    address: string;
    businessHours: string;
  };
  loanLimits: {
    minAmount: number;
    maxAmount: number;
    minTerm: number;
    maxTerm: number;
  };
  interestRates: {
    base: number;
    riskAdjustment: Record<string, number>;
  };
  features: {
    chatbot: boolean;
    onlineApplications: boolean;
    documentUpload: boolean;
    paymentReminders: boolean;
  };
}
