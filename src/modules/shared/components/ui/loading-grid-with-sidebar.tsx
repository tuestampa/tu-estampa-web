import LoadingGrid from "@/modules/shared/components/ui/loading-grid";
import { Skeleton } from "@/modules/shared/components/ui/skeleton";
import { cn } from "@/modules/shared/lib";

export default function LoadingGridWithSidebar({
  className,
}: {
  className?: string;
}) {
  return (
    <div
      className={cn(
        "grid grid-cols-[theme(spacing.sidebar)_1fr] gap-3 mt-10",
        className
      )}
    >
      <Skeleton className="h-screen" />
      <LoadingGrid />
    </div>
  );
}
