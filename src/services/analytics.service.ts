import { api } from '@/lib/axios';
import type { ApiResponse, PrincipalAnalytics, TeacherAnalytics, StudentAnalytics } from '@/types';

export const analyticsService = {
  getPrincipalStats: () => api.get<ApiResponse<PrincipalAnalytics>>('/analytics/principal'),
  getTeacherStats: () => api.get<ApiResponse<TeacherAnalytics>>('/analytics/teacher'),
  getStudentStats: () => api.get<ApiResponse<StudentAnalytics>>('/analytics/student'),
};
