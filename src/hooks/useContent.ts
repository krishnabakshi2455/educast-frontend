import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { contentService } from '@/services/content.service';

export const useMyContent = (filters?: { status?: string; subject?: string; date?: string }) =>
  useQuery({ queryKey: ['content', 'my', filters], queryFn: () => contentService.getMyContent(filters).then(r => r.data.data ?? []) });

export const useStudentFeed = (subject?: string) =>
  useQuery({ queryKey: ['content', 'feed', subject], queryFn: () => contentService.getStudentFeed(subject).then(r => r.data.data ?? []) });

export function useUploadContent() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: contentService.upload,
    onSuccess: () => { toast.success('Content uploaded successfully'); qc.invalidateQueries({ queryKey: ['content'] }); },
    onError: (err: any) => toast.error(err.response?.data?.message ?? 'Upload failed'),
  });
}

export function useDeleteContent() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => contentService.deleteContent(id),
    onSuccess: () => { toast.success('Content deleted'); qc.invalidateQueries({ queryKey: ['content'] }); },
    onError: (err: any) => toast.error(err.response?.data?.message ?? 'Delete failed'),
  });
}
