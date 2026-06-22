import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { classesService } from '@/services/classes.service';

export const useMyClasses = () =>
  useQuery({ queryKey: ['classes', 'my'], queryFn: () => classesService.getMyClasses().then(r => r.data.data) });

export const useAssignTeacher = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ classId, teacherId, subject }: { classId: string; teacherId: string; subject: string }) =>
      classesService.assignTeacher(classId, teacherId, subject),
    onSuccess: () => { toast.success('Teacher assigned'); qc.invalidateQueries({ queryKey: ['assignments'] }); },
    onError: (err: any) => toast.error(err.response?.data?.message ?? 'Failed'),
  });
};

export const useRemoveAssignment = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (assignmentId: string) => classesService.removeAssignment(assignmentId),
    onSuccess: () => { toast.success('Assignment removed'); qc.invalidateQueries({ queryKey: ['assignments'] }); },
    onError: (err: any) => toast.error(err.response?.data?.message ?? 'Failed'),
  });
};
