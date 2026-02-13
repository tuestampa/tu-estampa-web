import ProductCard from "@/modules/products/components/ui/product-card-v2";
import { useViewTypeReduce } from "@/modules/products/hooks/use-view-type-reducer";
import ProductFilters from "@/modules/products/components/ui/product-filters";
import ProductOrderViewTypePicker, {
  OrderBy,
} from "@/modules/products/components/ui/product-order-view-type-picker";
import { useListingProductsQuery } from "../queries/products-queries";
import QueryMatcher from "@/modules/shared/components/data-display/query-matcher";
import { cn, orderByToSort } from "@/modules/shared/lib";
import Pagination from "@/modules/shared/components/data-display/pagination";
import { useCallback } from "react";
import { StrictCriteria } from "@/modules/shared/util/criteria";
import { ProductFilterOption } from "@/modules/products/dtos/product-dtos";
import { LuSearchX } from "react-icons/lu";
import ProductFilterBadgeList from "@/modules/products/components/ui/product-filter-badge-list";
import LoadingGrid from "@/modules/shared/components/ui/loading-grid";
import { parseAsJson, useQueryState } from "nuqs";
import { strictCriteriaSchema } from "@/modules/shared/zod-schemas/criteria-schemas";
import Breadcrumbs from "@/modules/shared/components/ui/breadcrumbs";
import { useLocation } from "react-router-dom";
import { getMainImage, getMaxDiscountPrice } from "../utils/product-utils";

const ListingProducts = () => {
  const location = useLocation();
  const categoryName = location.state?.categoryName;
  const { viewAsGrid, viewAsList, isGrid, isList } = useViewTypeReduce();

  const [criteria, setCriteria] = useQueryState(
    "criteria",
    parseAsJson(strictCriteriaSchema.parse).withDefault({
      size: 12,
      page: 1,
      sorts: [{ field: "createdAt", direction: "desc" }],
      filters: [],
    }),
  );

  const [productsQueryResult] = useListingProductsQuery({
    criteria,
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

  const handleOrderByChange = (orderBy: OrderBy) => {
    setCriteria((criteria) => ({
      ...criteria,
      sorts: [orderByToSort(orderBy)],
    }));
  };

  const handleRemoveFilter = (index: number) => {
    setCriteria((criteria) => ({
      ...criteria,
      filters: criteria.filters.filter((_, i) => i !== index),
    }));
  };

  const breadcrumbs: { label: string; href?: string }[] = [
    { label: "Inicio", href: "/" },
    { label: "Comprar", href: "/comprar" },
  ];

  if (categoryName) {
    breadcrumbs.push({ label: categoryName });
  }

  return (
    <div className="container">
      <Breadcrumbs breadcrumbs={breadcrumbs} />

      <div className="grid grid-cols-1 lg:grid-cols-[290px_minmax(0,_1fr)]">
        {/* RESULTS COUNT COLUMN */}
        <div className="hidden lg:flex lg:items-center">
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
            onOrderByChange={handleOrderByChange}
          />
        </div>

        {/* FILTERS COLUMN */}
        <ProductFilters
          criteriaFilters={criteria.filters}
          onFilterClicked={handleFilterClick}
          className="row-start-3 mt-4 lg:row-auto lg:mt-0"
        />

        {/* CONTENT COLUMNS */}
        <QueryMatcher
          queryResult={productsQueryResult}
          loadingFallback={<LoadingGrid />}
        >
          {({ results: products, totalPages }) => (
            <div className="space-y-5">
              <ProductFilterBadgeList
                filters={criteria.filters}
                onRemove={handleRemoveFilter}
              />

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
                    "grid-cols-2 md:grid-cols-3": isGrid,
                    "grid-cols-1": isList,
                  })}
                >
                  {products.map((product) => (
                    <ProductCard
                      key={product.id}
                      to={`/listings/productos/${product.id}`}
                      horizontal={isList}
                    >
                      <ProductCard.Image
                        image={getMainImage(product.images)}
                        alt={product.name}
                      />
                      <ProductCard.Content>
                        <ProductCard.Name>{product.name}</ProductCard.Name>
                        <ProductCard.Price
                          price={product.price}
                          discountPrice={getMaxDiscountPrice(
                            product.price,
                            product.discounts,
                          )}
                        />
                      </ProductCard.Content>
                      <ProductCard.FavoriteButtonHContainer>
                        <ProductCard.FavoriteButton
                          productId={product.id}
                          isFavorite={false}
                          horizontal={isGrid}
                        />
                      </ProductCard.FavoriteButtonHContainer>
                    </ProductCard>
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

export default ListingProducts;
