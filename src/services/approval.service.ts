import { api } from '@/lib/axios';
import type { ApiResponse, Content } from '@/types';

export const approvalService = {
  getPending: (params?: { page?: number; limit?: number }) =>
    api.get<ApiResponse<Content[]>>('/approval/pending', { params }),
  approve: (id: string, remarks?: string) =>
    api.patch<ApiResponse<Content>>(`/approval/${id}/approve`, { remarks }),
  reject: (id: string, reason: string) =>
    api.patch<ApiResponse<Content>>(`/approval/${id}/reject`, { reason }),
};
