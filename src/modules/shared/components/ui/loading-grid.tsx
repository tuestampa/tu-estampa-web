import { Skeleton } from "@/modules/shared/components/ui/skeleton";
import { cn } from "@/modules/shared/lib";
import generateArray from "@/modules/shared/util/generate-array";

export default function LoadingGrid({ className }: { className?: string }) {
  return (
    <div className={cn("grid grid-cols-2 md:grid-cols-3 gap-4", className)}>
      {generateArray(9).map((n) => (
        <Skeleton key={n} className="h-96" />
      ))}
    </div>
  );
}
