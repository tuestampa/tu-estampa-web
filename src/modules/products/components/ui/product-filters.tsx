import Filter from "@/modules/shared/components/forms/filter";
import { IoFilterSharp } from "react-icons/io5";
import { useProductFiltersQuery } from "../../queries/product-queries";
import QueryMatcher from "@/modules/shared/components/data-display/query-matcher";
import { ProductFilterOption } from "../../dtos/product-dtos";
import { cn } from "@/modules/shared/lib";
import { Filter as CriteriaFilter } from "@/modules/shared/util/criteria";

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
  const [productFiltersQueryResult] = useProductFiltersQuery();

  return (
    <div className={cn("space-y-5", className)}>
      <div className="flex items-center text-primary space-x-2">
        <IoFilterSharp className="text-xl" />
        <span className="font-semibold">Filtros</span>
      </div>

      <div className="grid gap-y-5 gap-x-3 grid-cols-2 md:grid-cols-3 lg:grid-cols-1">
        <QueryMatcher queryResult={productFiltersQueryResult}>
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
    </div>
  );
};

export default ProductFilters;
