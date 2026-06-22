import { api } from '@/lib/axios';
import type { ApiResponse, User, School } from '@/types';

interface AuthResponseData {
  accessToken: string;
  refreshToken: string;
  user: User;
  school: School;
}

interface RegisterSchoolPayload {
  name: string;
  email: string;
  password: string;
  schoolName: string;
  schoolAddress?: string;
  schoolPhone?: string;
  schoolEmail?: string;
}

export const authService = {
  registerSchool: (payload: RegisterSchoolPayload) =>
    api.post<ApiResponse<AuthResponseData>>('/auth/schools/register', payload),

  loginPrincipal: (schoolCode: string, email: string, password: string) =>
    api.post<ApiResponse<AuthResponseData>>('/auth/login/principal', { schoolCode, email, password }),

  loginTeacher: (schoolCode: string, email: string, password: string) =>
    api.post<ApiResponse<AuthResponseData>>('/auth/login/teacher', { schoolCode, email, password }),

  loginStudent: (schoolCode: string, email: string, password: string, classNumber: number, section: string) =>
    api.post<ApiResponse<AuthResponseData>>('/auth/login/student', {
      schoolCode, email, password, classNumber, section: section.toUpperCase(),
    }),

  logout: (refreshToken: string) =>
    api.post('/auth/logout', { refreshToken }),
};
