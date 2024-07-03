import { Button } from "@/modules/shared/components/ui/button";
import SectionTitle from "../../components/ui/section-title";
import { Link } from "react-router-dom";
import UserAddressCard from "../../components/ui/user-card-address";

const Addresses = () => {
  return (
    <div className="px-4 sm:px-6 lg:px-8">
      <SectionTitle>Mis Direcciones</SectionTitle>
      <div className="flex justify-between items-center flex-col sm:flex-row">
        <p className="mb-4 sm:mb-0">No tienes ninguna dirección registrada</p>
        <Link to="/mi-cuenta/direcciones/crear-direccion">
          <Button>Añadir Dirección</Button>
        </Link>
      </div>
      <div className="flex flex-wrap">
        <UserAddressCard className="m-4 min-h-64 hover:shadow-xl relative w-64 bg-white rounded text-gray-500 p-8" />
      </div>
    </div>
  );
};

export default Addresses;
