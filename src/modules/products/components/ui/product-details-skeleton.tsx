import { Skeleton } from "@/modules/shared/components/ui/skeleton";

export default function ProductDetailsSkeleton() {
  return (
    <div className="container">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="grid grid-cols-[90px_minmax(0,_1fr)]">
          <div className="w-20 space-y-3">
            <Skeleton className="h-20 w-20" />
            <Skeleton className="h-20 w-20" />
            <Skeleton className="h-20 w-20" />
          </div>
          <Skeleton className="aspect-square" />
        </div>
        {/* LEFT HALF END */}

        <div className="">
          <Skeleton className="h-10 mb-6" />
          <Skeleton className="h-5 mb-1 w-3/4" />
          <Skeleton className="h-5 mb-1 w-2/5" />
          <Skeleton className="h-5 mb-1 w-5/6" />
          <Skeleton className="h-5 mb-6" />

          <div className="flex items-center gap-3 mb-10">
            <Skeleton className="h-10 w-10" />
            <Skeleton className="h-5 w-32" />
          </div>

          <div className="grid grid-cols-3 gap-3">
            <Skeleton className="h-44" />
            <Skeleton className="h-44" />
            <Skeleton className="h-44" />
          </div>
        </div>
        {/* RIGHT HALF END */}
      </div>
    </div>
  );
}
