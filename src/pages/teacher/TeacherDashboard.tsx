import { FileText, CheckCircle, Clock, XCircle, BookOpen } from 'lucide-react';
import { useTeacherAnalytics } from '@/hooks/useAnalytics';
import { StatCard } from '@/components/common/StatCard';
import { PageHeader } from '@/components/common/PageHeader';
import { ErrorState } from '@/components/common/ErrorState';

export const TeacherDashboard = () => {
  const { data, isLoading, isError, refetch } = useTeacherAnalytics();
  if (isError) return <ErrorState onRetry={refetch} />;

  const statusMap: Record<string, number> = {};
  data?.byStatus?.forEach(s => { statusMap[s.status] = s._count; });

  return (
    <div>
      <PageHeader title="Teacher Dashboard" description="Your content analytics and upload stats" />
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard title="Total Uploads" value={data?.totalUploads} icon={FileText} color="blue" loading={isLoading} />
        <StatCard title="Approved" value={statusMap['APPROVED']} icon={CheckCircle} color="green" loading={isLoading} />
        <StatCard title="Pending" value={statusMap['PENDING']} icon={Clock} color="yellow" loading={isLoading} />
        <StatCard title="Rejected" value={statusMap['REJECTED']} icon={XCircle} color="red" loading={isLoading} />
      </div>

      {data?.bySubject && data.bySubject.length > 0 && (
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-5">
          <h2 className="font-semibold text-gray-900 mb-4">Uploads by Subject</h2>
          <div className="space-y-3">
            {data.bySubject.map(s => (
              <div key={s.subject} className="flex items-center gap-3">
                <div className="w-4 h-4 rounded bg-blue-100 flex items-center justify-center"><BookOpen className="w-2.5 h-2.5 text-blue-600" /></div>
                <span className="text-sm text-gray-700 flex-1">{s.subject}</span>
                <span className="text-sm font-semibold text-gray-900">{s._count}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
