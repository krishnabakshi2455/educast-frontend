import { BookOpen, Users, FileText } from 'lucide-react';
import { useMyClasses } from '@/hooks/useClasses';
import { PageHeader } from '@/components/common/PageHeader';
import { EmptyState } from '@/components/common/EmptyState';
import { ErrorState } from '@/components/common/ErrorState';
import { Skeleton } from '@/components/ui/skeleton';
import type { TeacherAssignment } from '@/types';

export const MyClasses = () => {
  const { data, isLoading, isError, refetch } = useMyClasses();
  if (isError) return <ErrorState onRetry={refetch} />;

  const assignments = (Array.isArray(data) ? data : data ? [data] : []) as TeacherAssignment[];

  return (
    <div>
      <PageHeader title="My Classes" description="Classes and subjects you are assigned to" />
      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {Array.from({ length: 6 }).map((_, i) => <Skeleton key={i} className="h-36 rounded-xl" />)}
        </div>
      ) : assignments.length === 0 ? (
        <EmptyState icon={BookOpen} title="No classes assigned" description="You haven't been assigned to any classes yet." />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {assignments.map(a => (
            <div key={a.id} className="bg-white rounded-xl border border-gray-200 shadow-sm p-5">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center">
                  <BookOpen className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">
                    {a.class ? `Class ${a.class.classNumber}-${a.class.section}` : 'Unknown Class'}
                  </h3>
                  <p className="text-sm text-blue-600 font-medium">{a.subject}</p>
                </div>
              </div>
              <div className="flex gap-4 text-sm text-gray-500">
                <span className="flex items-center gap-1.5"><Users className="w-3.5 h-3.5" />{a.class?._count?.students ?? 0} students</span>
                <span className="flex items-center gap-1.5"><FileText className="w-3.5 h-3.5" />{a.class?._count?.content ?? 0} content</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
