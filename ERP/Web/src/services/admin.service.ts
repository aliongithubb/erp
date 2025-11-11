import { api } from '../utils/api';
import { User, Role, AuditLog, PaginatedResponse } from '../types';

export const adminService = {
  // Users
  async getUsers(params?: any): Promise<PaginatedResponse<User>> {
    return api.get<PaginatedResponse<User>>('/users', params);
  },

  async getUser(id: string): Promise<User> {
    return api.get<User>(`/users/${id}`);
  },

  async createUser(user: Partial<User>): Promise<User> {
    return api.post<User>('/users', user);
  },

  async updateUser(id: string, user: Partial<User>): Promise<User> {
    return api.put<User>(`/users/${id}`, user);
  },

  async deleteUser(id: string): Promise<void> {
    return api.delete<void>(`/users/${id}`);
  },

  async inviteUser(email: string, roleId: string): Promise<void> {
    return api.post<void>('/users/invite', { email, roleId });
  },

  // Roles
  async getRoles(): Promise<PaginatedResponse<Role>> {
    return api.get<PaginatedResponse<Role>>('/roles');
  },

  async getRole(id: string): Promise<Role> {
    return api.get<Role>(`/roles/${id}`);
  },

  async createRole(role: Partial<Role>): Promise<Role> {
    return api.post<Role>('/roles', role);
  },

  async updateRole(id: string, role: Partial<Role>): Promise<Role> {
    return api.put<Role>(`/roles/${id}`, role);
  },

  async deleteRole(id: string): Promise<void> {
    return api.delete<void>(`/roles/${id}`);
  },

  // Audit Logs
  async getAuditLogs(params?: any): Promise<PaginatedResponse<AuditLog>> {
    return api.get<PaginatedResponse<AuditLog>>('/audit', params);
  },

  // Dashboard Stats
  async getDashboardStats(): Promise<any> {
    return api.get('/dashboard/stats');
  },
};

