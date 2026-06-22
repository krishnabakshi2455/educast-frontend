import { api } from '@/lib/axios';
import type { ApiResponse, TeacherAssignment, ClassItem } from '@/types';

export const classesService = {
  getMyClasses: () => api.get<ApiResponse<TeacherAssignment[] | ClassItem>>('/classes/my'),
  assignTeacher: (classId: string, teacherId: string, subject: string) =>
    api.post<ApiResponse<TeacherAssignment>>(`/classes/${classId}/teachers`, { teacherId, subject }),
  removeAssignment: (assignmentId: string) =>
    api.delete(`/classes/assignments/${assignmentId}`),
  getAssignments: (schoolId: string) =>
    api.get<ApiResponse<TeacherAssignment[]>>(`/schools/${schoolId}/classes/assignments`),
};
