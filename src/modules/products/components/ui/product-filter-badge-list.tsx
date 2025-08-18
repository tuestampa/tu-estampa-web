import { Filter } from "@/modules/shared/util/criteria";
import { useProductFiltersQuery } from "../../queries/product-queries";
import { ScrollArea } from "@/modules/shared/components/ui/scroll-area";
import { Badge } from "@/modules/shared/components/ui/badge";
import { TfiWand } from "react-icons/tfi";

interface ProductFilterBadgeListProps {
  filters: Filter[];
  onRemove?: (filterIndex: number) => void;
}

const ProductFilterBadgeList = ({
  filters,
  onRemove,
}: ProductFilterBadgeListProps) => {
  const [productFiltersQueryResult] = useProductFiltersQuery();

  if (!productFiltersQueryResult.data?.length || !filters.length) {
    return null;
  }

  return (
    <ScrollArea className="w-full max-w-full pb-4">
      <div className="flex gap-2 px-4 md:px-0">
        {filters
          .map((filter, i) => {
            if (filter.field === "search") {
              return (
                <Badge
                  key={filter.field}
                  variant="secondary"
                  className="whitespace-nowrap"
                >
                  <span className="mr-1">Busqueda: {filter.value}</span>
                  <button
                    type="button"
                    className="inline-flex h-4 w-4 items-center justify-center rounded-full hover:bg-muted/50"
                    onClick={() => onRemove?.(i)}
                    aria-label={`Remove ${filter.value} filter`}
                  >
                    <TfiWand className="h-3 w-3" />
                  </button>
                </Badge>
              );
            }

            const productFilterIndex = productFiltersQueryResult.data.findIndex(
              (pf) => pf.options.some((option) => option.field === filter.field)
            );

            if (productFilterIndex < 0) {
              return null;
            }

            const productFilter =
              productFiltersQueryResult.data[productFilterIndex];

            return (
              <Badge
                key={filter.field}
                variant="secondary"
                className="whitespace-nowrap"
              >
                <span className="mr-1">{productFilter.label}</span>
                <button
                  type="button"
                  className="inline-flex h-4 w-4 items-center justify-center rounded-full hover:bg-muted/50"
                  onClick={() => onRemove?.(i)}
                  aria-label={`Remove ${productFilter.label} filter`}
                >
                  <TfiWand className="h-3 w-3" />
                </button>
              </Badge>
            );
          })
          .filter(Boolean)}
      </div>
    </ScrollArea>
  );
};

export default ProductFilterBadgeList;
