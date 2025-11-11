import { api } from '../utils/api';
import { 
  Account, 
  Invoice, 
  Payment, 
  FinancialReport,
  PaginatedResponse 
} from '../types';

export const financeService = {
  // Accounts
  async getAccounts(): Promise<PaginatedResponse<Account>> {
    return api.get<PaginatedResponse<Account>>('/accounts');
  },

  async getAccount(id: string): Promise<Account> {
    return api.get<Account>(`/accounts/${id}`);
  },

  async createAccount(account: Partial<Account>): Promise<Account> {
    return api.post<Account>('/accounts', account);
  },

  async updateAccount(id: string, account: Partial<Account>): Promise<Account> {
    return api.put<Account>(`/accounts/${id}`, account);
  },

  async deleteAccount(id: string): Promise<void> {
    return api.delete<void>(`/accounts/${id}`);
  },

  // Invoices
  async getInvoices(params?: any): Promise<PaginatedResponse<Invoice>> {
    return api.get<PaginatedResponse<Invoice>>('/invoices', params);
  },

  async getInvoice(id: string): Promise<Invoice> {
    return api.get<Invoice>(`/invoices/${id}`);
  },

  async createInvoice(invoice: Partial<Invoice>): Promise<Invoice> {
    return api.post<Invoice>('/invoices', invoice);
  },

  async updateInvoice(id: string, invoice: Partial<Invoice>): Promise<Invoice> {
    return api.put<Invoice>(`/invoices/${id}`, invoice);
  },

  async deleteInvoice(id: string): Promise<void> {
    return api.delete<void>(`/invoices/${id}`);
  },

  async downloadInvoicePDF(id: string): Promise<Blob> {
    const response = await api.client.get(`/invoices/${id}/pdf`, {
      responseType: 'blob',
    });
    return response.data;
  },

  // Payments
  async getPayments(params?: any): Promise<PaginatedResponse<Payment>> {
    return api.get<PaginatedResponse<Payment>>('/payments', params);
  },

  async getPayment(id: string): Promise<Payment> {
    return api.get<Payment>(`/payments/${id}`);
  },

  async createPayment(payment: Partial<Payment>): Promise<Payment> {
    return api.post<Payment>('/payments', payment);
  },

  async updatePayment(id: string, payment: Partial<Payment>): Promise<Payment> {
    return api.put<Payment>(`/payments/${id}`, payment);
  },

  // Reports
  async getTrialBalance(startDate: string, endDate: string): Promise<FinancialReport> {
    return api.get<FinancialReport>('/reports/trialbalance', { startDate, endDate });
  },

  async getProfitLoss(startDate: string, endDate: string): Promise<FinancialReport> {
    return api.get<FinancialReport>('/reports/pl', { startDate, endDate });
  },

  async getBalanceSheet(endDate: string): Promise<FinancialReport> {
    return api.get<FinancialReport>('/reports/balancesheet', { endDate });
  },

  async getAgingReport(type: 'receivables' | 'payables'): Promise<FinancialReport> {
    return api.get<FinancialReport>(`/reports/aging?type=${type}`);
  },
};

