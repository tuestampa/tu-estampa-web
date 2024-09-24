import QueryMatcher from "@/modules/shared/components/data-display/query-matcher";
import { useStoresQuery } from "../queries/store-queries";
import Pagination from "@/modules/shared/components/data-display/pagination";
import FeaturedStoreAd from "@/modules/home/components/featured-store-card";
import { Input } from "@/modules/shared/components/ui/input";
import { useState } from "react";
import { StrictCriteria } from "@/modules/shared/util/criteria";

const Stores = () => {
  const [criteria, setCriteria] = useState<StrictCriteria>({
    size: 12,
    page: 1,
    sorts: [{ field: "createdAt", direction: "desc" }],
    filters: [],
  });

  const setCurrentPage = (page: number) => {
    setCriteria((criteria) => ({
      ...criteria,
      page,
    }));
  };

  const [storesQueryResult] = useStoresQuery({ criteria });

  return (
    <div className="container">
      <QueryMatcher queryResult={storesQueryResult}>
        {({ results, totalPages }) => (
          <div className="space-y-5">
            <div className="grid grid-cols-4 gap-4">
              <Input
                className="col-span-4 h-12 px-4 text-lg placeholder:text-gray-400"
                placeholder="Buscar tiendas"
              />
              {results.map((store) => (
                <FeaturedStoreAd
                  key={store.id}
                  store={store}
                  className="w-full m-0"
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

export default Stores;
