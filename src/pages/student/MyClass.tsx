import { BookOpen, Users, FileText } from 'lucide-react';
import { useMyClasses } from '@/hooks/useClasses';
import { PageHeader } from '@/components/common/PageHeader';
import { ErrorState } from '@/components/common/ErrorState';
import { Skeleton } from '@/components/ui/skeleton';
import type { ClassItem } from '@/types';

export const MyClass = () => {
  const { data, isLoading, isError, refetch } = useMyClasses();
  if (isError) return <ErrorState onRetry={refetch} />;

  const classData = data as ClassItem | undefined;

  return (
    <div>
      <PageHeader title="My Class" description="Your class details and teachers" />
      {isLoading ? (
        <div className="space-y-4"><Skeleton className="h-32 rounded-xl" /><Skeleton className="h-48 rounded-xl" /></div>
      ) : classData ? (
        <div className="space-y-4">
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-blue-100 rounded-xl flex items-center justify-center">
                <BookOpen className="w-7 h-7 text-blue-600" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-gray-900">Class {classData.classNumber}-{classData.section}</h2>
                <div className="flex gap-4 text-sm text-gray-500 mt-1">
                  <span className="flex items-center gap-1"><Users className="w-3.5 h-3.5" />{classData._count?.students ?? 0} students</span>
                  <span className="flex items-center gap-1"><FileText className="w-3.5 h-3.5" />{classData._count?.content ?? 0} content items</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="text-center py-12 text-gray-400">You are not assigned to any class.</div>
      )}
    </div>
  );
};
