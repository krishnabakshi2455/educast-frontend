import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { approvalService } from '@/services/approval.service';

export const usePendingContent = () =>
  useQuery({ queryKey: ['approval', 'pending'], queryFn: () => approvalService.getPending().then(r => r.data.data ?? []) });

export function useApproveContent() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, remarks }: { id: string; remarks?: string }) => approvalService.approve(id, remarks),
    onSuccess: () => { toast.success('Content approved'); qc.invalidateQueries({ queryKey: ['approval'] }); qc.invalidateQueries({ queryKey: ['analytics'] }); },
    onError: (err: any) => toast.error(err.response?.data?.message ?? 'Failed'),
  });
}

export function useRejectContent() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, reason }: { id: string; reason: string }) => approvalService.reject(id, reason),
    onSuccess: () => { toast.success('Content rejected'); qc.invalidateQueries({ queryKey: ['approval'] }); qc.invalidateQueries({ queryKey: ['analytics'] }); },
    onError: (err: any) => toast.error(err.response?.data?.message ?? 'Failed'),
  });
}
