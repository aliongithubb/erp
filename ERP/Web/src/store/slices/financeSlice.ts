import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Account, Invoice, Payment } from '../../types';

interface FinanceState {
  accounts: Account[];
  invoices: Invoice[];
  payments: Payment[];
  selectedInvoice: Invoice | null;
  loading: boolean;
  error: string | null;
}

const initialState: FinanceState = {
  accounts: [],
  invoices: [],
  payments: [],
  selectedInvoice: null,
  loading: false,
  error: null,
};

const financeSlice = createSlice({
  name: 'finance',
  initialState,
  reducers: {
    setAccounts: (state, action: PayloadAction<Account[]>) => {
      state.accounts = action.payload;
    },
    addAccount: (state, action: PayloadAction<Account>) => {
      state.accounts.push(action.payload);
    },
    updateAccount: (state, action: PayloadAction<Account>) => {
      const index = state.accounts.findIndex((a) => a.id === action.payload.id);
      if (index !== -1) {
        state.accounts[index] = action.payload;
      }
    },
    setInvoices: (state, action: PayloadAction<Invoice[]>) => {
      state.invoices = action.payload;
    },
    addInvoice: (state, action: PayloadAction<Invoice>) => {
      state.invoices.push(action.payload);
    },
    updateInvoice: (state, action: PayloadAction<Invoice>) => {
      const index = state.invoices.findIndex((i) => i.id === action.payload.id);
      if (index !== -1) {
        state.invoices[index] = action.payload;
      }
    },
    setSelectedInvoice: (state, action: PayloadAction<Invoice | null>) => {
      state.selectedInvoice = action.payload;
    },
    setPayments: (state, action: PayloadAction<Payment[]>) => {
      state.payments = action.payload;
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
  },
});

export const {
  setAccounts,
  addAccount,
  updateAccount,
  setInvoices,
  addInvoice,
  updateInvoice,
  setSelectedInvoice,
  setPayments,
  setLoading,
  setError,
} = financeSlice.actions;
export default financeSlice.reducer;

