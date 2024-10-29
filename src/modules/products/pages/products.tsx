import ProductCard from "../components/ui/product-card";
import { useViewTypeReduce } from "../hooks/use-view-type-reducer";
import ProductFilters from "../components/ui/product-filters";
import ProductOrderViewTypePicker, {
  OrderBy,
} from "../components/ui/product-order-view-type-picker";
import {
  useProductFiltersQuery,
  useProductsQuery,
} from "../queries/product-queries";
import QueryMatcher from "@/modules/shared/components/data-display/query-matcher";
import { cn, orderByToSort } from "@/modules/shared/lib";
import Pagination from "@/modules/shared/components/data-display/pagination";
import { useCallback, useEffect, useState } from "react";
import { StrictCriteria } from "@/modules/shared/util/criteria";
import { ProductFilterOption } from "../dtos/product-dtos";
import { useParams, useSearchParams } from "react-router-dom";
import { Badge } from "@/modules/shared/components/ui/badge";
import { LuSearchX } from "react-icons/lu";

const Products = () => {
  const { viewAsGrid, viewAsList, isGrid, isList } = useViewTypeReduce();
  const { categoryId } = useParams();
  const [searchParams] = useSearchParams();

  const [productFiltersQueryResult] = useProductFiltersQuery();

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
    setCriteria((criteria) => {
      const filters = [...criteria.filters];

      const filterIndex = filters.findIndex((f) => filter.field === f.field);

      const newFilter = {
        field: filter.field,
        operator: filter.operator,
        value: filter.value,
      };

      if (filterIndex < 0) {
        filters.push(newFilter);
      } else {
        filters.splice(filterIndex, 1, newFilter);
      }

      const newCriteria: StrictCriteria = {
        ...criteria,
        filters,
      };

      return newCriteria;
    });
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
          criteriaFilters={criteria.filters}
          onFilterClicked={handleFilterClick}
          className="row-start-3 mt-4 lg:row-auto lg:mt-0"
        />

        {/* CONTENT COLUMNS */}
        <QueryMatcher queryResult={productsQueryResult}>
          {({ results: products, totalPages }) => (
            <div className="space-y-5">
              {productFiltersQueryResult.data && (
                <div className="space-x-3">
                  {criteria.filters
                    .map((filter, i) => {
                      const productFilterIndex =
                        productFiltersQueryResult.data.findIndex((pf) =>
                          pf.options.some(
                            (option) => option.field === filter.field
                          )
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
                            onClick={() => {
                              setCriteria((criteria) => ({
                                ...criteria,
                                filters: criteria.filters.filter(
                                  (_, j) => j !== i
                                ),
                              }));
                            }}
                          >
                            &times;
                          </button>
                        </Badge>
                      );
                    })
                    .filter(Boolean)}
                </div>
              )}

              {products.length === 0 ? (
                <div className="flex flex-col items-center text-gray-600 py-12">
                  <LuSearchX className="text-7xl text-gray-500" />
                  <p className="text-center">
                    No se econtraron resultados, intenta cambiando los filtros.
                  </p>
                </div>
              ) : (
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
              )}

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
