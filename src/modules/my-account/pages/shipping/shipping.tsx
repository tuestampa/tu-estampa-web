import ShippingsTable from "@/modules/shipping/components/shippings-table";
import SectionTitle from "../../components/ui/section-title";

const Shipping = () => {
  return (
    <div>
      <SectionTitle>Mis Envios</SectionTitle>

      <ShippingsTable />
    </div>
  );
};

export default Shipping;
