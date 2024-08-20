import DataTable, {
  DataTableColumnDef,
} from "@/modules/shared/components/data-display/data-table/data-table";
import usePagination from "@/modules/shared/hooks/use-pagination";
import { getOrdersQuery } from "../../queries/orders-queries";
import { Order } from "../../dtos/orders";
import OrderStatusBadge from "@/modules/shared/components/ui/status-state-badge";

const columns: DataTableColumnDef<Order>[] = [
  { headerName: "Referencia", field: "ordernumber" },
  { headerName: "Direccion", field: "address" },
  { headerName: "Tienda", field: "storeId" },
  { headerName: "Total", field: "total" },
  { headerName: "Pago", field: "paymentMethodCode" },
  {
    headerName: "Estado",
    render: (order) => <OrderStatusBadge orderStatus={order.orderStatus} />,
  },
];

const OrdersTable = () => {
  const pagination = usePagination();

  /** Missing pagination query params */
  const { data: orders, isLoading: ordersIsLoading } = getOrdersQuery({
    onSuccess: ({ total }) => pagination.setNumberOfItems(total),
  });

  return (
    <DataTable
      items={orders?.results ?? []}
      columns={columns}
      isLoading={ordersIsLoading}
      pagination={pagination}
    />
  );
};

export default OrdersTable;
