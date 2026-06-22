import { useState } from 'react';
import { FileText, Image, Video, File, ExternalLink } from 'lucide-react';
import { useStudentFeed } from '@/hooks/useContent';
import { PageHeader } from '@/components/common/PageHeader';
import { EmptyState } from '@/components/common/EmptyState';
import { ErrorState } from '@/components/common/ErrorState';
import { Skeleton } from '@/components/ui/skeleton';
import { Input } from '@/components/ui/input';
import { formatDateTime } from '@/lib/utils';
import type { Content } from '@/types';

const ContentViewer = ({ item }: { item: Content }) => {
  if (item.fileType === 'IMAGE') {
    return <img src={item.fileUrl} alt={item.title} className="w-full rounded-lg object-cover max-h-64" />;
  }
  if (item.fileType === 'VIDEO') {
    return <video src={item.fileUrl} controls className="w-full rounded-lg max-h-64" />;
  }
  if (item.fileType === 'PDF') {
    return (
      <a href={item.fileUrl} target="_blank" rel="noopener noreferrer"
        className="flex items-center gap-2 p-3 bg-red-50 border border-red-200 rounded-lg text-sm text-red-700 hover:bg-red-100 transition-colors">
        <FileText className="w-4 h-4" /> View PDF <ExternalLink className="w-3.5 h-3.5 ml-auto" />
      </a>
    );
  }
  return (
    <a href={item.fileUrl} target="_blank" rel="noopener noreferrer"
      className="flex items-center gap-2 p-3 bg-gray-50 border border-gray-200 rounded-lg text-sm text-gray-700 hover:bg-gray-100 transition-colors">
      <File className="w-4 h-4" /> Open Document <ExternalLink className="w-3.5 h-3.5 ml-auto" />
    </a>
  );
};

export const ContentFeed = () => {
  const [subject, setSubject] = useState('');
  const { data: items = [], isLoading, isError, refetch } = useStudentFeed(subject || undefined);

  const typeIcon = (type: string) => {
    if (type === 'IMAGE') return <Image className="w-4 h-4 text-blue-500" />;
    if (type === 'VIDEO') return <Video className="w-4 h-4 text-purple-500" />;
    if (type === 'PDF') return <FileText className="w-4 h-4 text-red-500" />;
    return <File className="w-4 h-4 text-gray-500" />;
  };

  if (isError) return <ErrorState onRetry={refetch} />;

  return (
    <div>
      <PageHeader title="Content Feed" description="Educational content shared with your class" />
      <Input
        placeholder="Filter by subject..."
        value={subject}
        onChange={e => setSubject(e.target.value)}
        className="mb-6 max-w-xs"
      />

      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {Array.from({ length: 6 }).map((_, i) => <Skeleton key={i} className="h-56 rounded-xl" />)}
        </div>
      ) : items.length === 0 ? (
        <EmptyState icon={FileText} title="No content available" description="Your teachers haven't uploaded any content yet." />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {items.map(item => (
            <div key={item.id} className="bg-white rounded-xl border border-gray-200 shadow-sm p-4">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-2">
                  {typeIcon(item.fileType)}
                  <div>
                    <h3 className="text-sm font-semibold text-gray-900 leading-tight">{item.title}</h3>
                    <p className="text-xs text-gray-500">{item.subject} · {item.uploader?.name}</p>
                  </div>
                </div>
                <span className="text-xs text-gray-400 whitespace-nowrap">{formatDateTime(item.createdAt)}</span>
              </div>
              {item.description && <p className="text-xs text-gray-500 mb-3">{item.description}</p>}
              <ContentViewer item={item} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
