import ProductCard from "../components/ui/product-card";
import { useViewTypeReduce } from "../hooks/use-view-type-reducer";
import ProductFilters from "../components/ui/product-filters";
import ProductOrderViewTypePicker from "../components/ui/product-order-view-type-picker";
import { useProductsQuery } from "../queries/product-queries";
import QueryMatcher from "@/modules/shared/components/data-display/query-matcher";
import { cn } from "@/modules/shared/lib";
import Pagination from "@/modules/shared/components/data-display/pagination";
import { useState } from "react";

const Products = () => {
  const { viewAsGrid, viewAsList, isGrid, isList } = useViewTypeReduce();
  const [currentPage, setCurrentPage] = useState(1);

  const [productsQueryResult, productsQueryKey] = useProductsQuery({
    criteria: {
      size: 12,
      page: currentPage,
    },
  });

  return (
    <div className="container">
      <div className="grid grid-cols-[290px_1fr]">
        {/* RESULTS COUNT COLUMN */}
        <div className="flex items-center">
          <p className="text-xs text-gray-600">1000 resultados</p>
        </div>

        {/* ORDER AND VIEW TYPE COLUMN */}
        <ProductOrderViewTypePicker
          onGridView={viewAsGrid}
          onListView={viewAsList}
          isGrid={isGrid}
          isList={isList}
        />

        {/* FILTERS COLUMN */}
        <ProductFilters />

        {/* CONTENT COLUMNS */}
        <QueryMatcher queryResult={productsQueryResult}>
          {({ results: products, totalPages }) => (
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
                  currentPage={currentPage}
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
