import { useState } from 'react';
import { Trash2, FileText, Image, Video, File } from 'lucide-react';
import { useMyContent, useDeleteContent } from '@/hooks/useContent';
import { PageHeader } from '@/components/common/PageHeader';
import { EmptyState } from '@/components/common/EmptyState';
import { ErrorState } from '@/components/common/ErrorState';
import { ContentStatusBadge } from '@/components/common/ContentStatusBadge';
import { Skeleton } from '@/components/ui/skeleton';
import { Button } from '@/components/ui/button';
import { Select } from '@/components/ui/select';
import { formatDateTime } from '@/lib/utils';

const typeIcon = (type: string) => {
  if (type === 'IMAGE') return <Image className="w-4 h-4 text-blue-500" />;
  if (type === 'VIDEO') return <Video className="w-4 h-4 text-purple-500" />;
  if (type === 'PDF') return <FileText className="w-4 h-4 text-red-500" />;
  return <File className="w-4 h-4 text-gray-500" />;
};

export const MyContent = () => {
  const [status, setStatus] = useState('');
  const { data: items = [], isLoading, isError, refetch } = useMyContent({ status: status || undefined });
  const deleteContent = useDeleteContent();

  if (isError) return <ErrorState onRetry={refetch} />;

  return (
    <div>
      <PageHeader title="My Content" description="All the content you've uploaded" />
      <div className="flex gap-3 mb-5">
        <Select
          value={status}
          onChange={e => setStatus(e.target.value)}
          options={[{ value: 'PENDING', label: 'Pending' }, { value: 'APPROVED', label: 'Approved' }, { value: 'REJECTED', label: 'Rejected' }]}
          placeholder="All statuses"
          className="w-44"
        />
      </div>

      {isLoading ? (
        <div className="space-y-3">{Array.from({ length: 5 }).map((_, i) => <Skeleton key={i} className="h-16 rounded-xl" />)}</div>
      ) : items.length === 0 ? (
        <EmptyState icon={FileText} title="No content yet" description="Upload your first piece of content to get started." />
      ) : (
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-gray-50">
              <tr>{['', 'Title', 'Subject', 'Class', 'Uploaded', 'Status', ''].map((h, i) => (
                <th key={i} className="text-left px-5 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">{h}</th>
              ))}</tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {items.map(c => (
                <tr key={c.id} className="hover:bg-gray-50">
                  <td className="pl-5 py-3">{typeIcon(c.fileType)}</td>
                  <td className="px-5 py-3 font-medium text-gray-900 max-w-[180px]">
                    <div className="truncate">{c.title}</div>
                    {c.rejectionReason && <div className="text-xs text-red-500 mt-0.5 truncate">{c.rejectionReason}</div>}
                  </td>
                  <td className="px-5 py-3 text-gray-500">{c.subject}</td>
                  <td className="px-5 py-3 text-gray-500">{c.class ? `${c.class.classNumber}-${c.class.section}` : '—'}</td>
                  <td className="px-5 py-3 text-gray-500 whitespace-nowrap">{formatDateTime(c.createdAt)}</td>
                  <td className="px-5 py-3"><ContentStatusBadge status={c.status} /></td>
                  <td className="px-5 py-3">
                    <Button
                      size="icon"
                      variant="ghost"
                      onClick={() => deleteContent.mutate(c.id)}
                      className="h-7 w-7 text-gray-400 hover:text-red-500"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};
