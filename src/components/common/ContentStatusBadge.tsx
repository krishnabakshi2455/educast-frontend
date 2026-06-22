import { Badge } from '@/components/ui/badge';
import type { ContentStatus } from '@/types';

export const ContentStatusBadge = ({ status }: { status: ContentStatus }) => {
  const map = {
    PENDING: { variant: 'warning' as const, label: 'Pending' },
    APPROVED: { variant: 'success' as const, label: 'Approved' },
    REJECTED: { variant: 'destructive' as const, label: 'Rejected' },
  };
  const { variant, label } = map[status];
  return <Badge variant={variant}>{label}</Badge>;
};
