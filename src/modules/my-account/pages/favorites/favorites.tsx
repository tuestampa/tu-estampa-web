import ProductOrderViewTypePicker, {
  OrderBy,
} from "@/modules/products/components/ui/product-order-view-type-picker";
import SectionTitle from "../../components/ui/section-title";
import ProductCard from "@/modules/products/components/ui/product-card";
import { useViewTypeReduce } from "@/modules/products/hooks/use-view-type-reducer";
import { cn, orderByToSort } from "@/modules/shared/lib";
import { useProductsQuery } from "@/modules/products/queries/product-queries";
import { useCallback, useState } from "react";
import { useAuth } from "@/modules/auth/context/auth-context";
import QueryMatcher from "@/modules/shared/components/data-display/query-matcher";
import Pagination from "@/modules/shared/components/data-display/pagination";
import { StrictCriteria } from "@/modules/shared/util/criteria";

const Favorites = () => {
  const { viewAsGrid, viewAsList, isGrid, isList } = useViewTypeReduce();
  const { user } = useAuth();

  const [criteria, setCriteria] = useState<StrictCriteria>({
    size: 12,
    page: 1,
    sorts: [{ field: "createdAt", direction: "desc" }],
    filters: [{ field: "favorite.customerId", operator: "=", value: user!.id }],
  });

  const setCurrentPage = useCallback((page: number) => {
    setCriteria((criteria) => ({
      ...criteria,
      page,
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

  return (
    <div>
      <SectionTitle>Mis productos favoritos</SectionTitle>
      <div className="hidden md:block">
        <ProductOrderViewTypePicker
          onGridView={viewAsGrid}
          onListView={viewAsList}
          isGrid={isGrid}
          isList={isList}
          onOrderByChange={handleOrderByChange}
        />
        /
      </div>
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
                currentPage={criteria.page}
                onPageChange={setCurrentPage}
                totalPages={totalPages}
              />
            )}
          </div>
        )}
      </QueryMatcher>
    </div>
  );
};

export default Favorites;
