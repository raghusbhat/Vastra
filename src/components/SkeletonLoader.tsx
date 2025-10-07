import { Skeleton } from '@/components/ui/skeleton';
import { Card } from '@/components/ui/card';
import { Loader2 } from 'lucide-react';

export function SkeletonLoader() {
  return (
    <Card className="p-8 space-y-6 bg-slate-900/30 border-slate-700">
      <div className="flex items-center justify-center gap-3 mb-4">
        <Loader2 className="h-6 w-6 text-[#00B8D9] animate-spin" />
        <p className="text-slate-200 font-medium">Creating magic...</p>
      </div>

      <div className="flex items-center gap-3 justify-center">
        <Skeleton className="h-1 flex-1 bg-slate-800" />
        <Skeleton className="h-6 w-40 bg-slate-800" />
        <Skeleton className="h-1 flex-1 bg-slate-800" />
      </div>

      <Skeleton className="w-full aspect-square rounded bg-slate-800 shimmer" />

      <div className="grid grid-cols-3 gap-3">
        <Skeleton className="h-12 rounded bg-slate-800" />
        <Skeleton className="h-12 rounded bg-slate-800" />
        <Skeleton className="h-12 rounded bg-slate-800" />
      </div>
    </Card>
  );
}
