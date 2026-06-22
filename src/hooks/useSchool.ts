import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { schoolsService } from '@/services/schools.service';
import { useAuthStore } from '@/store/auth.store';

export const useSetupClasses = () => {
  const qc = useQueryClient();
  const { school } = useAuthStore();
  return useMutation({
    mutationFn: (p: { numberOfClasses: number; numberOfSections: number }) =>
      schoolsService.setupClasses(school!.id, p).then(r => r.data.data!),
    onSuccess: () => { toast.success('Classes generated'); qc.invalidateQueries({ queryKey: ['classes'] }); },
    onError: (err: any) => toast.error(err.response?.data?.message ?? 'Failed'),
  });
};

export const useTeachers = () => {
  const { school } = useAuthStore();
  return useQuery({
    queryKey: ['teachers', school?.id],
    queryFn: () => schoolsService.getTeachers(school!.id).then(r => r.data.data ?? []),
    enabled: !!school?.id,
  });
};

export const useAddTeacher = () => {
  const qc = useQueryClient();
  const { school } = useAuthStore();
  return useMutation({
    mutationFn: (p: { name: string; email: string; password: string }) =>
      schoolsService.addTeacher(school!.id, p),
    onSuccess: () => { toast.success('Teacher added'); qc.invalidateQueries({ queryKey: ['teachers'] }); },
    onError: (err: any) => toast.error(err.response?.data?.message ?? 'Failed'),
  });
};

export const useStudents = () => {
  const { school } = useAuthStore();
  return useQuery({
    queryKey: ['students', school?.id],
    queryFn: () => schoolsService.getStudents(school!.id).then(r => r.data.data ?? []),
    enabled: !!school?.id,
  });
};

export const useAddStudent = () => {
  const qc = useQueryClient();
  const { school } = useAuthStore();
  return useMutation({
    mutationFn: (p: { name: string; email: string; password: string; classId: string }) =>
      schoolsService.addStudent(school!.id, p),
    onSuccess: () => { toast.success('Student added'); qc.invalidateQueries({ queryKey: ['students'] }); },
    onError: (err: any) => toast.error(err.response?.data?.message ?? 'Failed'),
  });
};

export const useClasses = () => {
  const { school } = useAuthStore();
  // console.log('useClasses school:', school); // ← add this
  return useQuery({
    queryKey: ['classes', school?.id],
    queryFn: () => schoolsService.getClasses(school!.id).then(r => r.data.data ?? []),
    enabled: !!school?.id,
  });
};
