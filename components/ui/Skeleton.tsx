import { cn } from "@/lib/utils";

interface SkeletonProps {
  className?: string;
  style?: React.CSSProperties;
}

export function Skeleton({ className, style }: SkeletonProps) {
  return (
    <div
      className={cn("skeleton-shimmer rounded-lg", className)}
      style={style}
      aria-hidden="true"
    />
  );
}

export function GlobeSkeleton() {
  return (
    <div className="flex min-h-[calc(100dvh-4rem)] flex-col items-center justify-center px-6">
      <Skeleton className="h-[min(70vw,480px)] w-[min(70vw,480px)] rounded-full" />
      <p className="mt-8 text-sm tracking-wide text-muted">
        Loading atlas...
      </p>
    </div>
  );
}

export function GallerySkeleton() {
  const aspects = ["3/4", "4/3", "1", "4/5", "8/5", "3/4", "1", "2/3", "4/3"];
  return (
    <div className="container-narrow grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {aspects.map((aspect, i) => (
        <Skeleton
          key={i}
          className="h-64 w-full"
          style={{ aspectRatio: aspect }}
        />
      ))}
    </div>
  );
}
