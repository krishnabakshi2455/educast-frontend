import { School, Users, BookOpen, FileText, Clock, CheckCircle, XCircle, UserCheck } from 'lucide-react';
import { usePrincipalAnalytics } from '@/hooks/useAnalytics';
import { StatCard } from '@/components/common/StatCard';
import { PageHeader } from '@/components/common/PageHeader';
import { ContentStatusBadge } from '@/components/common/ContentStatusBadge';
import { ErrorState } from '@/components/common/ErrorState';
import { Skeleton } from '@/components/ui/skeleton';
import { formatDateTime } from '@/lib/utils';

export const PrincipalDashboard = () => {
  const { data, isLoading, isError, refetch } = usePrincipalAnalytics();

  if (isError) return <ErrorState onRetry={refetch} />;

  return (
    <div>
      <PageHeader title="Principal Dashboard" description="Overview of your school's EduCast activity" />
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard title="Schools" value={data?.schools} icon={School} color="blue" loading={isLoading} />
        <StatCard title="Classes" value={data?.totalClasses} icon={BookOpen} color="purple" loading={isLoading} />
        <StatCard title="Teachers" value={data?.totalTeachers} icon={UserCheck} color="green" loading={isLoading} />
        <StatCard title="Students" value={data?.totalStudents} icon={Users} color="yellow" loading={isLoading} />
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard title="Total Content" value={data?.content.total} icon={FileText} color="gray" loading={isLoading} />
        <StatCard title="Pending" value={data?.content.pending} icon={Clock} color="yellow" loading={isLoading} />
        <StatCard title="Approved" value={data?.content.approved} icon={CheckCircle} color="green" loading={isLoading} />
        <StatCard title="Rejected" value={data?.content.rejected} icon={XCircle} color="red" loading={isLoading} />
      </div>

      <div className="bg-white rounded-xl border border-gray-200 shadow-sm">
        <div className="p-5 border-b border-gray-100">
          <h2 className="font-semibold text-gray-900">Recent Pending Content</h2>
        </div>
        {isLoading ? (
          <div className="p-5 space-y-3">{Array.from({ length: 4 }).map((_, i) => <Skeleton key={i} className="h-10 w-full" />)}</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50">
                <tr>
                  {['Title', 'Teacher', 'Subject', 'Class', 'Uploaded', 'Status'].map(h => (
                    <th key={h} className="text-left px-5 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {(data?.recentPendingContent ?? []).length === 0 ? (
                  <tr><td colSpan={6} className="text-center py-8 text-gray-400">No pending content</td></tr>
                ) : data?.recentPendingContent.map(c => (
                  <tr key={c.id} className="hover:bg-gray-50">
                    <td className="px-5 py-3 font-medium text-gray-900 max-w-[180px] truncate">{c.title}</td>
                    <td className="px-5 py-3 text-gray-500">{c.uploader?.name}</td>
                    <td className="px-5 py-3 text-gray-500">{c.subject}</td>
                    <td className="px-5 py-3 text-gray-500">{c.class ? `Class ${c.class.classNumber}-${c.class.section}` : '—'}</td>
                    <td className="px-5 py-3 text-gray-500 whitespace-nowrap">{formatDateTime(c.createdAt)}</td>
                    <td className="px-5 py-3"><ContentStatusBadge status={c.status} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};
