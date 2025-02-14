import { useCallback, useState } from "react";
import { useViewTypeReduce } from "../hooks/use-view-type-reducer";
import { StrictCriteria } from "@/modules/shared/util/criteria";
import { useProductsQuery } from "../queries/product-queries";
import { ProductFilterOption } from "../dtos/product-dtos";
import ProductOrderViewTypePicker from "../components/ui/product-order-view-type-picker";
import ProductFilters from "../components/ui/product-filters";
import QueryMatcher from "@/modules/shared/components/data-display/query-matcher";
import { cn } from "@/modules/shared/lib";
import ProductCard from "../components/ui/product-card";
import Pagination from "@/modules/shared/components/data-display/pagination";
import { useParams } from "react-router-dom";
import ResultsOrFallback from "@/modules/shared/components/data-display/results-or-fallback";
import { useStoreDetailsQuery } from "@/modules/stores/queries/store-queries";
import { Skeleton } from "@/modules/shared/components/ui/skeleton";

const StoreLoadingFallback = () => (
  <>
    <Skeleton className="h-96 flex items-center justify-center">
      <Skeleton className="h-52 aspect-square shadow-md rounded-md border" />
    </Skeleton>

    <div className="container grid grid-cols-[theme(spacing.sidebar)_1fr] gap-3 mt-10">
      <Skeleton className="h-screen" />
      <Skeleton className="h-screen" />
    </div>
  </>
);

const StoreProducts = () => {
  const { id } = useParams();
  const [storeDetailsResult] = useStoreDetailsQuery(id!);

  const { viewAsGrid, viewAsList, isGrid, isList } = useViewTypeReduce();

  const [criteria, setCriteria] = useState<StrictCriteria>({
    size: 12,
    page: 1,
    sorts: [{ field: "createdAt", direction: "desc" }],
    filters: [{ field: "storeId", operator: "=", value: id }],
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

  return (
    <QueryMatcher
      queryResult={storeDetailsResult}
      loadingFallback={<StoreLoadingFallback />}
    >
      {(store) =>
        store === null ? (
          <div className="container text-center">Tienda no encontrada</div>
        ) : (
          <>
            <div className="h-96 relative flex items-center justify-center">
              <img
                src={store.banner}
                alt="Banner de tienda"
                className="absolute h-full w-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-gray-950 to-gray-950 opacity-20" />
              <img
                src={store.logo}
                alt=""
                className="relative h-52 aspect-square rounded-md shadow-md"
              />
            </div>

            <div className="container mt-12">
              <div className="grid grid-cols-[theme(spacing.sidebar)_1fr]">
                {/* RESULTS COUNT COLUMN */}
                <div className="flex items-center">
                  <p className="text-xs text-gray-600">
                    {productsQueryResult.data?.total} resultados
                  </p>
                </div>

                {/* ORDER AND VIEW TYPE COLUMN */}
                <div className="hidden md:block">
                  <ProductOrderViewTypePicker
                    onGridView={viewAsGrid}
                    onListView={viewAsList}
                    isGrid={isGrid}
                    isList={isList}
                  />
                </div>

                {/* FILTERS COLUMN */}
                <ProductFilters onFilterClicked={handleFilterClick} />

                {/* CONTENT COLUMNS */}
                <QueryMatcher queryResult={productsQueryResult}>
                  {({ results: products, totalPages }) => (
                    <ResultsOrFallback hasItems={products.length > 0}>
                      <div className="space-y-5">
                        <div
                          className={cn("grid gap-4", {
                            "grid-cols-3": isGrid,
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
                    </ResultsOrFallback>
                  )}
                </QueryMatcher>
              </div>
            </div>
          </>
        )
      }
    </QueryMatcher>
  );
};

export default StoreProducts;
