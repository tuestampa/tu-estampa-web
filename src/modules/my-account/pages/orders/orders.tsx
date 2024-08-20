import OrdersTable from "../../components/orders/orders-table";
import SectionTitle from "../../components/ui/section-title";

const Orders = () => {
  return (
    <>
      <div>
        <SectionTitle>Mis Pedidos</SectionTitle>
      </div>
      <OrdersTable />
    </>
  );
};

export default Orders;
