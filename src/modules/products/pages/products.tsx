import ProductCard from "../components/ui/product-card";
import { useViewTypeReduce } from "../hooks/use-view-type-reducer";
import ProductFilters from "../components/ui/product-filters";
import ProductOrderViewTypePicker, {
  OrderBy,
} from "../components/ui/product-order-view-type-picker";
import { useProductsQuery } from "../queries/product-queries";
import QueryMatcher from "@/modules/shared/components/data-display/query-matcher";
import { cn, orderByToSort } from "@/modules/shared/lib";
import Pagination from "@/modules/shared/components/data-display/pagination";
import { useCallback, useEffect, useState } from "react";
import { StrictCriteria } from "@/modules/shared/util/criteria";
import { ProductFilterOption } from "../dtos/product-dtos";
import { useParams, useSearchParams } from "react-router-dom";

const Products = () => {
  const { viewAsGrid, viewAsList, isGrid, isList } = useViewTypeReduce();
  const { categoryId } = useParams();
  const [searchParams] = useSearchParams();

  const search = searchParams.get("search");

  const [criteria, setCriteria] = useState<StrictCriteria>({
    size: 12,
    page: 1,
    sorts: [{ field: "createdAt", direction: "desc" }],
    filters: [],
  });

  const setCurrentPage = useCallback((page: number) => {
    setCriteria((criteria) => ({
      ...criteria,
      page,
    }));
  }, []);

  const handleFilterClick = useCallback((filter: ProductFilterOption) => {
    setCriteria((criteria) => ({
      ...criteria,
      filters: [
        ...criteria.filters,
        { field: filter.field, operator: filter.operator, value: filter.value },
      ],
    }));
  }, []);

  const [productsQueryResult, productsQueryKey] = useProductsQuery({
    criteria,
  });

  const handleOrderByChange = (orderBy: OrderBy) => {
    setCriteria((criteria) => ({
      ...criteria,
      sorts: [orderByToSort(orderBy)],
    }));
  };

  useEffect(() => {
    if (search) {
      setCriteria((criteria) => ({
        ...criteria,
        filters: [{ field: "search", operator: "contains", value: search }],
      }));
    } else if (categoryId) {
      setCriteria((criteria) => ({
        ...criteria,
        filters: [{ field: "category.id", operator: "=", value: categoryId }],
      }));
    } else {
      setCriteria((criteria) => ({
        ...criteria,
        filters: [],
      }));
    }
  }, [search, categoryId]);

  return (
    <div className="container">
      <div className="grid grid-cols-1 lg:grid-cols-[290px_minmax(0,_1fr)]">
        {/* RESULTS COUNT COLUMN */}
        <div className="hidden lg:flex lg:items-center">
          <p className="text-xs text-gray-600">
            {productsQueryResult.data?.total} resultados
          </p>
        </div>

        {/* ORDER AND VIEW TYPE COLUMN */}
        <ProductOrderViewTypePicker
          onGridView={viewAsGrid}
          onListView={viewAsList}
          isGrid={isGrid}
          isList={isList}
          onOrderByChange={handleOrderByChange}
        />

        {/* FILTERS COLUMN */}
        <ProductFilters
          onFilterClicked={handleFilterClick}
          className="row-start-3 mt-4 lg:row-auto lg:mt-0"
        />

        {/* CONTENT COLUMNS */}
        <QueryMatcher queryResult={productsQueryResult}>
          {({ results: products, totalPages }) => (
            <div className="space-y-5">
              <div
                className={cn("grid gap-4", {
                  "grid-cols-1 sm:grid-cols-2 md:grid-cols-3": isGrid,
                  "grid-cols-1": isList,
                })}
              >
                {products.map((product) => (
                  <ProductCard
                    key={product.id}
                    horizontal={isList}
                    product={product}
                    productsQueryKey={productsQueryKey}
                  />
                ))}
              </div>

              {!!totalPages && (
                <Pagination
                  currentPage={criteria.page!}
                  onPageChange={setCurrentPage}
                  totalPages={totalPages}
                />
              )}
            </div>
          )}
        </QueryMatcher>
      </div>
    </div>
  );
};

export default Products;
