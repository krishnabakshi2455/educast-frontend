import { cn } from '@/lib/utils';
import { Skeleton } from '@/components/ui/skeleton';
import type { LucideIcon } from 'lucide-react';

interface StatCardProps {
  title: string;
  value?: number | string;
  icon: LucideIcon;
  color?: 'blue' | 'green' | 'yellow' | 'red' | 'purple' | 'gray';
  loading?: boolean;
}

const colors = {
  blue: 'bg-blue-50 text-blue-600',
  green: 'bg-green-50 text-green-600',
  yellow: 'bg-yellow-50 text-yellow-600',
  red: 'bg-red-50 text-red-600',
  purple: 'bg-purple-50 text-purple-600',
  gray: 'bg-gray-50 text-gray-600',
};

export const StatCard = ({ title, value, icon: Icon, color = 'blue', loading }: StatCardProps) => (
  <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-5">
    <div className="flex items-center justify-between mb-3">
      <p className="text-sm font-medium text-gray-500">{title}</p>
      <div className={cn('p-2 rounded-lg', colors[color])}>
        <Icon className="w-4 h-4" />
      </div>
    </div>
    {loading ? <Skeleton className="h-8 w-20" /> : <p className="text-2xl font-bold text-gray-900">{value ?? 0}</p>}
  </div>
);
