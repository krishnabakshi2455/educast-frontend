import { useQuery } from '@tanstack/react-query';
import { analyticsService } from '@/services/analytics.service';

export const usePrincipalAnalytics = () =>
  useQuery({ queryKey: ['analytics', 'principal'], queryFn: () => analyticsService.getPrincipalStats().then(r => r.data.data!) });

export const useTeacherAnalytics = () =>
  useQuery({ queryKey: ['analytics', 'teacher'], queryFn: () => analyticsService.getTeacherStats().then(r => r.data.data!) });

export const useStudentAnalytics = () =>
  useQuery({ queryKey: ['analytics', 'student'], queryFn: () => analyticsService.getStudentStats().then(r => r.data.data!) });
