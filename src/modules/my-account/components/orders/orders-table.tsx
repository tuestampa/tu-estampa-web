import DataTable, {
  DataTableColumnDef,
} from "@/modules/shared/components/data-display/data-table/data-table";
import usePagination from "@/modules/shared/hooks/use-pagination";
import { getOrdersQuery } from "../../queries/orders-queries";
import { OrderListingDto } from "../../dtos/orders";
import OrderStatusBadge from "@/modules/shared/components/ui/status-state-badge";
import { formatDateddMMyyyy, formatMoney } from "@/modules/shared/lib";
import CustomAvatar from "@/modules/shared/components/ui/custom-avatar";
import PaymentStatusBadge from "@/modules/shared/components/ui/payment-status-badge";
import OrderSheet from "./order-sheet";
import { useDisclosure } from "@/modules/shared/hooks/use-disclosure";
import { useState } from "react";
import { useSearchParams } from "react-router-dom";

const columns: DataTableColumnDef<OrderListingDto>[] = [
  { headerName: "Referencia", field: "orderNumber" },
  // {
  //   headerName: "Direccion",
  //   render: (order) =>
  //     order.address ? order.address.name : "Retira en tienda",
  // },
  {
    headerName: "Tienda",
    render: (order) => (
      <div className="flex flex-col items-center space-y-1">
        <CustomAvatar
          src={order.store.logo}
          alt={order.store.name}
          fallback={order.store.name}
        />
        <span className="text-xs">{order.store.name}</span>
      </div>
    ),
  },
  {
    headerName: "Estado",
    render: (order) => <OrderStatusBadge status={order.status} />,
  },
  {
    headerName: "Pago",
    render: (order) => <PaymentStatusBadge status={order.payment.status} />,
  },
  {
    headerName: "Costo de Envio",
    render: (order) => formatMoney(order.shippingCost),
  },
  { headerName: "Total", render: (order) => formatMoney(order.total) },
  {
    headerName: "Fecha de compra",
    render: (order) => formatDateddMMyyyy(order.createdAt),
  },
];

const OrdersTable = () => {
  const pagination = usePagination();
  const [searchParams] = useSearchParams();
  const orderNumber = searchParams.get("orderNumber");

  const { data: orders, isLoading: ordersIsLoading } = getOrdersQuery({
    criteria: {
      page: pagination.page,
      size: pagination.perPage,
      filters: orderNumber
        ? [
            {
              field: "orderNumber",
              operator: "=",
              value: orderNumber,
            },
          ]
        : [],
      sorts: [{ field: "createdAt", direction: "desc" }],
    },
    onSuccess: ({ total }) => pagination.setNumberOfItems(total),
  });

  const [selectedOrder, setSelectedOrder] = useState<OrderListingDto | null>(
    null
  );
  const { isOpen, close, open } = useDisclosure(true);

  return (
    <>
      <DataTable
        items={orders?.results ?? []}
        columns={columns}
        isLoading={ordersIsLoading}
        pagination={pagination}
        onRowClick={(order) => {
          setSelectedOrder(order);
          open();
        }}
      />

      {selectedOrder && (
        <OrderSheet
          open={isOpen}
          onOpenChange={(shouldOpen) => (shouldOpen ? open() : close())}
          orderId={selectedOrder.id}
        />
      )}
    </>
  );
};

export default OrdersTable;
