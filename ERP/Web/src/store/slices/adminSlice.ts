import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { User, Role, AuditLog } from '../../types';

interface AdminState {
  users: User[];
  roles: Role[];
  auditLogs: AuditLog[];
  selectedUser: User | null;
  loading: boolean;
}

const initialState: AdminState = {
  users: [],
  roles: [],
  auditLogs: [],
  selectedUser: null,
  loading: false,
};

const adminSlice = createSlice({
  name: 'admin',
  initialState,
  reducers: {
    setUsers: (state, action: PayloadAction<User[]>) => {
      state.users = action.payload;
    },
    addUser: (state, action: PayloadAction<User>) => {
      state.users.push(action.payload);
    },
    updateUser: (state, action: PayloadAction<User>) => {
      const index = state.users.findIndex((u) => u.id === action.payload.id);
      if (index !== -1) {
        state.users[index] = action.payload;
      }
    },
    setRoles: (state, action: PayloadAction<Role[]>) => {
      state.roles = action.payload;
    },
    setAuditLogs: (state, action: PayloadAction<AuditLog[]>) => {
      state.auditLogs = action.payload;
    },
    setSelectedUser: (state, action: PayloadAction<User | null>) => {
      state.selectedUser = action.payload;
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
  },
});

export const {
  setUsers,
  addUser,
  updateUser,
  setRoles,
  setAuditLogs,
  setSelectedUser,
  setLoading,
} = adminSlice.actions;
export default adminSlice.reducer;

