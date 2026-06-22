import { BookOpen, FileText, Clock } from 'lucide-react';
import { useStudentAnalytics } from '@/hooks/useAnalytics';
import { StatCard } from '@/components/common/StatCard';
import { PageHeader } from '@/components/common/PageHeader';
import { ErrorState } from '@/components/common/ErrorState';
import { formatDateTime } from '@/lib/utils';

export const StudentDashboard = () => {
  const { data, isLoading, isError, refetch } = useStudentAnalytics();
  if (isError) return <ErrorState onRetry={refetch} />;

  return (
    <div>
      <PageHeader
        title="Student Dashboard"
        description={data?.assignedClass ? `Class ${data.assignedClass.classNumber}-${data.assignedClass.section}` : undefined}
      />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
        <StatCard title="My Class" value={data?.assignedClass ? `${data.assignedClass.classNumber}-${data.assignedClass.section}` : 'Not assigned'} icon={BookOpen} color="blue" loading={isLoading} />
        <StatCard title="Available Content" value={data?.availableContent} icon={FileText} color="green" loading={isLoading} />
        <StatCard title="Recent Updates" value={data?.recentContent.length} icon={Clock} color="purple" loading={isLoading} />
      </div>

      {(data?.recentContent.length ?? 0) > 0 && (
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm">
          <div className="p-5 border-b border-gray-100"><h2 className="font-semibold text-gray-900">Recent Content</h2></div>
          <div className="divide-y divide-gray-100">
            {data?.recentContent.map(c => (
              <div key={c.id} className="px-5 py-3 flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-900">{c.title}</p>
                  <p className="text-xs text-gray-500">{c.subject} · {c.uploader?.name}</p>
                </div>
                <span className="text-xs text-gray-400">{formatDateTime(c.createdAt)}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
