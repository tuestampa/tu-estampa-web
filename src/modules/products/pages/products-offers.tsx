import { useViewTypeReduce } from "../hooks/use-view-type-reducer";
import ProductFilters from "../components/ui/product-filters";
import ProductOrderViewTypePicker from "../components/ui/product-order-view-type-picker";
import { cn } from "@/modules/shared/lib";
import { useState } from "react";
import { useProductsQuery } from "../queries/product-queries";
import QueryMatcher from "@/modules/shared/components/data-display/query-matcher";
import Pagination from "@/modules/shared/components/data-display/pagination";
import ProductCard from "../components/ui/product-card-v2";

const ProductsOffers = () => {
  const { viewAsGrid, viewAsList, isGrid, isList } = useViewTypeReduce();
  const [currentPage, setCurrentPage] = useState(1);

  const [productsQueryResult, productsQueryKey] = useProductsQuery({
    criteria: {
      size: 12,
      page: currentPage,
      filters: [{ field: "hasDiscount", operator: "=", value: true }],
    },
  });

  return (
    <div className="container">
      <div className="grid grid-cols-[290px_1fr]">
        {/* RESULTS COUNT COLUMN */}
        <div className="flex items-center">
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
        />

        {/* FILTERS COLUMN */}
        <ProductFilters />

        {/* CONTENT COLUMNS */}
        <QueryMatcher queryResult={productsQueryResult}>
          {({ results: products, totalPages }) => (
            <div className="space-y-5">
              <div
                className={cn("grid gap-4", {
                  // Responsive grid layout
                  "grid-cols-1 sm:grid-cols-2 md:grid-cols-3": isGrid, // Adjusts the number of columns based on screen size
                  "grid-cols-1": isList, // Single column layout for list view
                })}
              >
                {products.map((product) => (
                  <ProductCard
                    key={product.id}
                    horizontal={isList}
                    to={`/producto/${product.id}`}
                  >
                    <ProductCard.Image
                      image={product.image}
                      alt={product.name}
                    />
                    <ProductCard.Content>
                      <ProductCard.Name>{product.name}</ProductCard.Name>
                      <ProductCard.Price
                        price={product.price}
                        discountPrice={product.discountPrice}
                      />
                    </ProductCard.Content>

                    <ProductCard.FavoriteButtonHContainer>
                      <ProductCard.FavoriteButton
                        productsQueryKey={productsQueryKey}
                        isFavorite={product.isFavorite}
                        horizontal={isGrid}
                        productId={product.id}
                      />
                    </ProductCard.FavoriteButtonHContainer>
                  </ProductCard>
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

export default ProductsOffers;
