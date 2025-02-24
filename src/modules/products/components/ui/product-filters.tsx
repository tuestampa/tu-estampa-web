import { Filter as CriteriaFilter } from "@/modules/shared/util/criteria";
import { useState } from "react";
import { ProductFilterOption } from "../../dtos/product-dtos";
import { useProductFiltersQuery } from "../../queries/product-queries";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/modules/shared/components/ui/sheet";
import { Button } from "@/modules/shared/components/ui/button";
import { LuSlidersHorizontal } from "react-icons/lu";
import QueryMatcher from "@/modules/shared/components/data-display/query-matcher";
import { cn } from "@/modules/shared/lib";
import Filter from "@/modules/shared/components/forms/filter";

export interface ProductFiltersProps {
  criteriaFilters?: CriteriaFilter[];
  onFilterClicked?: (filter: ProductFilterOption) => void;
  className?: string;
}

const ProductFilters = ({
  criteriaFilters = [],
  onFilterClicked,
  className,
}: ProductFiltersProps) => {
  const [open, setOpen] = useState(false);
  const [productFiltersQueryResult] = useProductFiltersQuery();

  return (
    <>
      {/* Mobile Filter Button */}
      <div className="sticky top-0 z-40 flex items-center justify-between bg-background/95 px-4 py-3 backdrop-blur lg:hidden">
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <Button variant="outline" size="sm" className="gap-2">
              <LuSlidersHorizontal className="h-4 w-4" />
              Filtros
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="w-full max-w-xs p-0">
            <SheetHeader className="px-6 py-4">
              <SheetTitle>Filtros</SheetTitle>
            </SheetHeader>
            <div className="overflow-y-auto px-6">
              <FilterContent
                queryResult={productFiltersQueryResult}
                criteriaFilters={criteriaFilters}
                onFilterClicked={(filter) => {
                  onFilterClicked?.(filter);
                  setOpen(false);
                }}
              />
            </div>
          </SheetContent>
        </Sheet>
      </div>

      {/* Desktop Filters */}
      <div className={cn("hidden lg:block", className)}>
        <div className="space-y-4">
          <div className="flex items-center gap-2 font-semibold">
            <LuSlidersHorizontal className="h-4 w-4" />
            <span>Filtros</span>
          </div>
          <FilterContent
            queryResult={productFiltersQueryResult}
            criteriaFilters={criteriaFilters}
            onFilterClicked={onFilterClicked}
          />
        </div>
      </div>
    </>
  );
};

const FilterContent = ({
  queryResult,
  criteriaFilters,
  onFilterClicked,
}: {
  queryResult: any;
  criteriaFilters: CriteriaFilter[];
  onFilterClicked?: (filter: ProductFilterOption) => void;
}) => {
  return (
    <div className="space-y-6 pb-6">
      <QueryMatcher queryResult={queryResult}>
        {(filters) =>
          filters.map((filter) => (
            <Filter
              key={filter.label}
              title={filter.label}
              options={filter.options}
              onOptionClick={(option) => onFilterClicked?.(option)}
              criteriaFilters={criteriaFilters}
            />
          ))
        }
      </QueryMatcher>
    </div>
  );
};

export default ProductFilters;
