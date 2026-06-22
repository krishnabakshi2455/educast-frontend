export type Role = 'PRINCIPAL' | 'TEACHER' | 'STUDENT';
export type ContentStatus = 'PENDING' | 'APPROVED' | 'REJECTED';
export type FileType = 'IMAGE' | 'VIDEO' | 'PDF' | 'DOCUMENT';

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  schoolId: string;
  classId?: string | null;
  createdAt?: string;
}

export interface School {
  id: string;
  schoolCode: string;
  name: string;
  address?: string;
  phone?: string;
  email?: string;
}

export interface ClassItem {
  id: string;
  classNumber: number;
  section: string;
  school?: School;
  _count?: { students: number; content: number };
}

export interface TeacherAssignment {
  id: string;
  subject: string;
  teacher?: { id: string; name: string; email: string };
  class?: ClassItem;
}

export interface Content {
  id: string;
  title: string;
  description?: string;
  subject: string;
  fileUrl: string;
  fileType: FileType;
  mimeType: string;
  status: ContentStatus;
  startTime?: string;
  endTime?: string;
  rotationDuration?: number;
  uploader?: { id: string; name: string };
  class?: ClassItem;
  createdAt: string;
  rejectionReason?: string;
  remarks?: string;
}

export interface PrincipalAnalytics {
  schools: number;
  totalClasses: number;
  totalTeachers: number;
  totalStudents: number;
  content: {
    total: number;
    pending: number;
    approved: number;
    rejected: number;
  };
  recentPendingContent: Content[];
}

export interface TeacherAnalytics {
  totalUploads: number;
  byStatus: { status: ContentStatus; _count: number }[];
  bySubject: { subject: string; _count: number }[];
  byFileType: { fileType: FileType; _count: number }[];
}

export interface StudentAnalytics {
  assignedClass: ClassItem | null;
  availableContent: number;
  recentContent: Content[];
}

export interface ApiResponse<T> {
  success: boolean;
  message?: string;
  data?: T;
  meta?: { page: number; limit: number; total: number; totalPages: number };
}

export interface ApiError {
  success: false;
  message: string;
  errors?: { field: string; message: string }[];
}
