import { Filter } from "@/modules/shared/util/criteria";
import { useProductFiltersQuery } from "../../queries/product-queries";
import { Badge } from "@/modules/shared/components/ui/badge";

interface ProductFilterBadgeListProps {
  filters: Filter[];
  onRemove?: (filterIndex: number) => void;
}

const ProductFilterBadgeList = ({
  filters,
  onRemove,
}: ProductFilterBadgeListProps) => {
  const [productFiltersQueryResult] = useProductFiltersQuery();

  return (
    <div>
      {productFiltersQueryResult.data && (
        <div className="space-x-3">
          {filters
            .map((filter, i) => {
              const productFilterIndex =
                productFiltersQueryResult.data.findIndex((pf) =>
                  pf.options.some((option) => option.field === filter.field)
                );

              if (productFilterIndex < 0) {
                return null;
              }

              const productFilter =
                productFiltersQueryResult.data[productFilterIndex];

              return (
                <Badge
                  key={filter.field}
                  className="inline-flex items-center gap-2 pr-1"
                >
                  <span>{productFilter.label}</span>
                  <button
                    type="submit"
                    className="text-xl leading-none px-1"
                    onClick={() => onRemove?.(i)}
                  >
                    &times;
                  </button>
                </Badge>
              );
            })
            .filter(Boolean)}
        </div>
      )}
    </div>
  );
};

export default ProductFilterBadgeList;
