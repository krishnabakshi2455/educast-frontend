import { api } from '@/lib/axios';
import type { ApiResponse, Content } from '@/types';

interface UploadPayload {
  file: File;
  title: string;
  description?: string;
  subject: string;
  classId?: string;
  startTime?: string;
  endTime?: string;
  rotationDuration?: string;
}

export const contentService = {
  upload: (payload: UploadPayload) => {
    const fd = new FormData();
    fd.append('file', payload.file);
    fd.append('title', payload.title);
    fd.append('subject', payload.subject);
    if (payload.description) fd.append('description', payload.description);
    if (payload.classId) fd.append('classId', payload.classId);
    if (payload.startTime) fd.append('startTime', payload.startTime);
    if (payload.endTime) fd.append('endTime', payload.endTime);
    if (payload.rotationDuration) fd.append('rotationDuration', payload.rotationDuration);
    return api.post<ApiResponse<Content>>('/content/upload', fd, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },
  getMyContent: (params?: { status?: string; subject?: string; date?: string }) =>
    api.get<ApiResponse<Content[]>>('/content/my', { params }),
  deleteContent: (id: string) => api.delete(`/content/${id}`),
  getStudentFeed: (subject?: string) =>
    api.get<ApiResponse<Content[]>>('/content/student/feed', { params: subject ? { subject } : undefined }),
  getAllContent: (params?: { page?: number; limit?: number }) =>
    api.get<ApiResponse<Content[]>>('/content', { params }),
};
