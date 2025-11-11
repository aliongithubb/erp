// API Configuration
export const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api/v1';

// Local Storage Keys
export const STORAGE_KEYS = {
  TOKEN: 'auth_token',
  REFRESH_TOKEN: 'refresh_token',
  USER: 'user',
  THEME: 'theme',
} as const;

// App Configuration
export const APP_CONFIG = {
  NAME: 'NetBitSol ERP',
  VERSION: '1.0.0',
  APP_URL: import.meta.env.VITE_APP_URL || 'http://localhost:3000',
} as const;

// Navigation Menu Items
export const MENU_ITEMS = [
  {
    title: 'Dashboard',
    path: '/dashboard',
    icon: 'Home',
  },
  {
    title: 'Finance',
    icon: 'DollarSign',
    children: [
      { title: 'Chart of Accounts', path: '/finance/accounts' },
      { title: 'Invoices', path: '/finance/invoices' },
      { title: 'Payments', path: '/finance/payments' },
      { title: 'Reports', path: '/finance/reports' },
    ],
  },
  {
    title: 'Admin',
    icon: 'Settings',
    children: [
      { title: 'Users', path: '/admin/users' },
      { title: 'Roles', path: '/admin/roles' },
      { title: 'Audit Logs', path: '/admin/audit' },
      { title: 'Settings', path: '/admin/settings' },
    ],
  },
] as const;

// Account Types
export const ACCOUNT_TYPES = [
  { value: 'ASSET', label: 'Asset', color: 'bg-green-100 text-green-800' },
  { value: 'LIABILITY', label: 'Liability', color: 'bg-red-100 text-red-800' },
  { value: 'EQUITY', label: 'Equity', color: 'bg-blue-100 text-blue-800' },
  { value: 'INCOME', label: 'Income', color: 'bg-purple-100 text-purple-800' },
  { value: 'EXPENSE', label: 'Expense', color: 'bg-orange-100 text-orange-800' },
] as const;

// Invoice Statuses
export const INVOICE_STATUSES = [
  { value: 'DRAFT', label: 'Draft', color: 'bg-gray-100 text-gray-800' },
  { value: 'SENT', label: 'Sent', color: 'bg-blue-100 text-blue-800' },
  { value: 'PAID', label: 'Paid', color: 'bg-green-100 text-green-800' },
  { value: 'PARTIAL', label: 'Partial', color: 'bg-yellow-100 text-yellow-800' },
  { value: 'OVERDUE', label: 'Overdue', color: 'bg-red-100 text-red-800' },
  { value: 'CANCELLED', label: 'Cancelled', color: 'bg-gray-100 text-gray-800' },
] as const;

// Payment Methods
export const PAYMENT_METHODS = [
  { value: 'CASH', label: 'Cash' },
  { value: 'BANK_TRANSFER', label: 'Bank Transfer' },
  { value: 'CHEQUE', label: 'Cheque' },
  { value: 'CREDIT_CARD', label: 'Credit Card' },
  { value: 'DEBIT_CARD', label: 'Debit Card' },
  { value: 'OTHER', label: 'Other' },
] as const;

