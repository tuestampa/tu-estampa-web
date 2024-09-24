import { Button } from "@/modules/shared/components/ui/button";
import SectionTitle from "../../components/ui/section-title";
import { Link } from "react-router-dom";
import AddressCard from "../../components/ui/address-card";
import { useAddressesQuery } from "../../queries/address-queries";
import QueryMatcher from "@/modules/shared/components/data-display/query-matcher";
import Pagination from "@/modules/shared/components/data-display/pagination";
import { useState } from "react";

const Addresses = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [addressQueryResult] = useAddressesQuery();

  return (
    <div className="p-4 sm:p-6 md:p-8">
      <div className="flex justify-between items-center flex-col sm:flex-row">
        <SectionTitle className="text-lg sm:text-xl md:text-2xl">
          Mis Direcciones
        </SectionTitle>
        <Link
          to="/mi-cuenta/direcciones/crear-direccion"
          className="mt-4 sm:mt-0"
        >
          <Button>Añadir Dirección</Button>
        </Link>
      </div>

      <QueryMatcher queryResult={addressQueryResult}>
        {({ results: addresses, totalPages }) => (
          <div className="space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {addresses.map((address) => (
                <AddressCard key={address.id} address={address} />
              ))}
            </div>
            {!!totalPages && (
              <Pagination
                totalPages={totalPages}
                currentPage={currentPage}
                onPageChange={setCurrentPage}
              />
            )}
          </div>
        )}
      </QueryMatcher>
    </div>
  );
};

export default Addresses;
