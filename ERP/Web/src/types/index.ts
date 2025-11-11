// Auth Types
export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: string;
  isActive: boolean;
  createdAt: string;
  lastLogin?: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface AuthResponse {
  access: string;
  refresh: string;
  user: User;
}

// Tenant Types
export interface Tenant {
  id: string;
  name: string;
  slug: string;
  domain: string;
  isActive: boolean;
  createdAt: string;
}

// Role Types
export interface Role {
  id: string;
  name: string;
  permissions: Permission[];
}

export interface Permission {
  id: string;
  name: string;
  module: string;
  action: string;
}

// Account Types
export interface Account {
  id: string;
  code: string;
  name: string;
  type: AccountType;
  parentId?: string;
  balance: number;
  isActive: boolean;
}

export type AccountType = 'ASSET' | 'LIABILITY' | 'EQUITY' | 'INCOME' | 'EXPENSE';

// Invoice Types
export interface Invoice {
  id: string;
  invoiceNumber: string;
  customerId: string;
  customerName: string;
  date: string;
  dueDate: string;
  status: InvoiceStatus;
  subTotal: number;
  tax: number;
  total: number;
  items: InvoiceItem[];
  notes?: string;
  createdAt: string;
}

export type InvoiceStatus = 'DRAFT' | 'SENT' | 'PAID' | 'PARTIAL' | 'OVERDUE' | 'CANCELLED';

export interface InvoiceItem {
  id: string;
  description: string;
  quantity: number;
  unitPrice: number;
  taxRate: number;
  amount: number;
}

// Payment Types
export interface Payment {
  id: string;
  invoiceId?: string;
  customerId?: string;
  vendorId?: string;
  type: PaymentType;
  paymentMethod: PaymentMethod;
  amount: number;
  date: string;
  reference: string;
  notes?: string;
  createdAt: string;
}

export type PaymentType = 'CUSTOMER' | 'VENDOR';
export type PaymentMethod = 'CASH' | 'BANK_TRANSFER' | 'CHEQUE' | 'CREDIT_CARD' | 'DEBIT_CARD' | 'OTHER';

// Report Types
export interface FinancialReport {
  period: string;
  data: ReportRow[];
  total: number;
}

export interface ReportRow {
  code: string;
  name: string;
  debit: number;
  credit: number;
  balance: number;
}

// Audit Log Types
export interface AuditLog {
  id: string;
  userId: string;
  userName: string;
  entity: string;
  entityId: string;
  action: string;
  timestamp: string;
  ipAddress: string;
  details?: Record<string, any>;
}

// Dashboard Types
export interface DashboardStats {
  totalRevenue: number;
  totalExpenses: number;
  netIncome: number;
  pendingInvoices: number;
  overdueInvoices: number;
  accountsReceivable: number;
  accountsPayable: number;
}

export interface Notification {
  id: string;
  type: 'info' | 'warning' | 'success' | 'error';
  title: string;
  message: string;
  timestamp: string;
  isRead: boolean;
}

// API Response Types
export interface PaginatedResponse<T> {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
}

export interface ApiError {
  message: string;
  errors?: Record<string, string[]>;
}

