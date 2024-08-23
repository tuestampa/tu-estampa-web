import DataTable, {
  DataTableColumnDef,
} from "@/modules/shared/components/data-display/data-table/data-table";
import usePagination from "@/modules/shared/hooks/use-pagination";
import { getOrdersQuery } from "../../queries/orders-queries";
import { Order } from "../../dtos/orders";
import OrderStatusBadge from "@/modules/shared/components/ui/status-state-badge";
import { formatDateddMMyyyy, formatMoney } from "@/modules/shared/lib";

const columns: DataTableColumnDef<Order>[] = [
  { headerName: "Referencia", field: "orderNumber" },
  {
    headerName: "Direccion",
    render: (order) =>
      order.address ? order.address.name : "Retira en tienda",
  },
  { headerName: "Tienda", render: (order) => order.store.name },
  {
    headerName: "Estado",
    render: (order) => <OrderStatusBadge status={order.status} />,
  },
  {
    headerName: "Costo de Envio",
    render: (order) => formatMoney(order.shippingCost),
  },
  { headerName: "Total", render: (order) => formatMoney(order.total) },
  {
    headerName: "Fecha de alta",
    render: (order) => formatDateddMMyyyy(order.createdAt),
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
