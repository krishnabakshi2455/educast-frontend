import { useState } from 'react';
import { CheckCircle, XCircle, Clock } from 'lucide-react';
import { usePendingContent, useApproveContent, useRejectContent } from '@/hooks/useApproval';
import { PageHeader } from '@/components/common/PageHeader';
import { EmptyState } from '@/components/common/EmptyState';
import { ErrorState } from '@/components/common/ErrorState';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Dialog } from '@/components/ui/dialog';
import { Skeleton } from '@/components/ui/skeleton';
import { formatDateTime } from '@/lib/utils';
import type { Content } from '@/types';

export const ContentApproval = () => {
  const { data: items = [], isLoading, isError, refetch } = usePendingContent();
  const approve = useApproveContent();
  const reject = useRejectContent();
  const [selected, setSelected] = useState<Content | null>(null);
  const [mode, setMode] = useState<'approve' | 'reject' | null>(null);
  const [remarks, setRemarks] = useState('');
  const [reason, setReason] = useState('');

  const openApprove = (c: Content) => { setSelected(c); setMode('approve'); setRemarks(''); };
  const openReject = (c: Content) => { setSelected(c); setMode('reject'); setReason(''); };
  const close = () => { setSelected(null); setMode(null); };

  const handleApprove = () => {
    if (!selected) return;
    approve.mutate({ id: selected.id, remarks: remarks || undefined }, { onSuccess: close });
  };
  const handleReject = () => {
    if (!selected || !reason.trim()) return;
    reject.mutate({ id: selected.id, reason }, { onSuccess: close });
  };

  if (isError) return <ErrorState onRetry={refetch} />;

  return (
    <div>
      <PageHeader title="Content Approval" description="Review and approve or reject teacher-uploaded content" />
      {isLoading ? (
        <div className="space-y-3">{Array.from({ length: 5 }).map((_, i) => <Skeleton key={i} className="h-20 w-full rounded-xl" />)}</div>
      ) : items.length === 0 ? (
        <EmptyState icon={Clock} title="No pending content" description="All content has been reviewed." />
      ) : (
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-gray-50">
              <tr>
                {['Title', 'Teacher', 'Subject', 'Class', 'Type', 'Uploaded', 'Actions'].map(h => (
                  <th key={h} className="text-left px-5 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {items.map(c => (
                <tr key={c.id} className="hover:bg-gray-50">
                  <td className="px-5 py-3 font-medium text-gray-900 max-w-[160px] truncate">{c.title}</td>
                  <td className="px-5 py-3 text-gray-500">{c.uploader?.name}</td>
                  <td className="px-5 py-3 text-gray-500">{c.subject}</td>
                  <td className="px-5 py-3 text-gray-500">{c.class ? `${c.class.classNumber}-${c.class.section}` : '—'}</td>
                  <td className="px-5 py-3"><span className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">{c.fileType}</span></td>
                  <td className="px-5 py-3 text-gray-500 whitespace-nowrap">{formatDateTime(c.createdAt)}</td>
                  <td className="px-5 py-3">
                    <div className="flex gap-2">
                      <Button size="sm" onClick={() => openApprove(c)} className="bg-green-600 hover:bg-green-700 text-white h-7 px-2.5 text-xs">
                        <CheckCircle className="w-3 h-3" /> Approve
                      </Button>
                      <Button size="sm" variant="destructive" onClick={() => openReject(c)} className="h-7 px-2.5 text-xs">
                        <XCircle className="w-3 h-3" /> Reject
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <Dialog open={mode === 'approve'} onClose={close} title="Approve Content">
        <p className="text-sm text-gray-600 mb-4">Approving: <strong>{selected?.title}</strong></p>
        <Textarea label="Remarks (optional)" value={remarks} onChange={e => setRemarks(e.target.value)} placeholder="Add a note for the teacher..." />
        <div className="flex gap-3 mt-4">
          <Button variant="outline" className="flex-1" onClick={close}>Cancel</Button>
          <Button className="flex-1 bg-green-600 hover:bg-green-700" loading={approve.isPending} onClick={handleApprove}>Approve</Button>
        </div>
      </Dialog>

      <Dialog open={mode === 'reject'} onClose={close} title="Reject Content">
        <p className="text-sm text-gray-600 mb-4">Rejecting: <strong>{selected?.title}</strong></p>
        <Textarea label="Rejection Reason *" value={reason} onChange={e => setReason(e.target.value)} placeholder="Explain why this content is being rejected..." />
        <div className="flex gap-3 mt-4">
          <Button variant="outline" className="flex-1" onClick={close}>Cancel</Button>
          <Button variant="destructive" className="flex-1" loading={reject.isPending} onClick={handleReject} disabled={!reason.trim()}>Reject</Button>
        </div>
      </Dialog>
    </div>
  );
};
