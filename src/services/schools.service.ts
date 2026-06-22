import { api } from '@/lib/axios';
import type { ApiResponse, ClassItem, User } from '@/types';

interface SetupClassesPayload { numberOfClasses: number; numberOfSections: number; }
interface AddTeacherPayload { name: string; email: string; password: string; }
interface AddStudentPayload { name: string; email: string; password: string; classId: string; }

export const schoolsService = {
  getSchools: () => api.get<ApiResponse<{ id: string; schoolCode: string; name: string }[]>>('/schools'),
  getSchool: (id: string) => api.get<ApiResponse<{ id: string; schoolCode: string; name: string; classes: ClassItem[] }>>(`/schools/${id}`),
  setupClasses: (schoolId: string, payload: SetupClassesPayload) =>
    api.post<ApiResponse<ClassItem[]>>(`/schools/${schoolId}/classes/setup`, payload),
  getClasses: (schoolId: string) =>
    api.get<ApiResponse<ClassItem[]>>(`/schools/${schoolId}/classes`),
  addTeacher: (schoolId: string, payload: AddTeacherPayload) =>
    api.post<ApiResponse<User>>(`/schools/${schoolId}/teachers`, payload),
  getTeachers: (schoolId: string) =>
    api.get<ApiResponse<User[]>>(`/schools/${schoolId}/teachers`),
  addStudent: (schoolId: string, payload: AddStudentPayload) =>
    api.post<ApiResponse<User>>(`/schools/${schoolId}/students`, payload),
  getStudents: (schoolId: string) =>
    api.get<ApiResponse<User[]>>(`/schools/${schoolId}/students`),
};
