import Filter from "@/modules/shared/components/forms/filter";
import { IoFilterSharp } from "react-icons/io5";
import { useProductFiltersQuery } from "../../queries/product-queries";
import QueryMatcher from "@/modules/shared/components/data-display/query-matcher";
import { ProductFilterOption } from "../../dtos/product-dtos";

export interface ProductFiltersProps {
  onFilterClicked?: (filter: ProductFilterOption) => void;
}

const ProductFilters = ({ onFilterClicked }: ProductFiltersProps) => {
  const [productFiltersQueryResult] = useProductFiltersQuery();

  return (
    <div className="space-y-5">
      <div className="flex items-center text-primary space-x-2">
        <IoFilterSharp className="text-xl" />
        <span className="font-semibold">Filtros</span>
      </div>

      <QueryMatcher queryResult={productFiltersQueryResult}>
        {(filters) =>
          filters.map((filter) => (
            <Filter
              key={filter.label}
              title={filter.label}
              options={filter.options}
              onOptionClick={(option) => onFilterClicked?.(option)}
            />
          ))
        }
      </QueryMatcher>
    </div>
  );
};

export default ProductFilters;
