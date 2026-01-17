import axios from 'axios';
import { Blueprint, Contract, ContractStatus, DashboardStats } from './types';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Blueprint APIs
export const blueprintApi = {
  getAll: () => api.get<Blueprint[]>('/blueprints'),
  getById: (id: string) => api.get<Blueprint>(`/blueprints/${id}`),
  create: (data: any) => api.post<Blueprint>('/blueprints', data),
  update: (id: string, data: any) => api.put<Blueprint>(`/blueprints/${id}`, data),
  delete: (id: string) => api.delete(`/blueprints/${id}`),
};

// Contract APIs
export const contractApi = {
  getAll: (status?: ContractStatus, blueprintId?: string) => {
    const params = new URLSearchParams();
    if (status) params.append('status', status);
    if (blueprintId) params.append('blueprintId', blueprintId);
    return api.get<Contract[]>(`/contracts?${params.toString()}`);
  },
  getById: (id: string) => api.get<Contract>(`/contracts/${id}`),
  create: (data: any) => api.post<Contract>('/contracts', data),
  updateStatus: (id: string, status: ContractStatus) => 
    api.put<Contract>(`/contracts/${id}/status`, { status }),
  getDashboardStats: () => api.get<DashboardStats>('/contracts/dashboard'),
};

export default api;
