import usePagination from "@/modules/shared/hooks/use-pagination";
import { useShippingsQuery } from "../queries/shipping-queries";
import DataTable, {
  DataTableColumnDef,
} from "@/modules/shared/components/data-display/data-table/data-table";
import { Shipping } from "../dtos/shipping-dtos";
import { formatDateddMMyyyy, formatMoney } from "@/modules/shared/lib";
import ShippingStatusBadge from "./shipping-status-badge";

const columns: DataTableColumnDef<Shipping>[] = [
  {
    headerName: "Direccion",
    render: (shipping) =>
      shipping.type === "shipping" ? (
        <span
          className="block max-w-48 truncate"
          title={shipping.address.lineOne}
        >
          {shipping.address.lineOne}
        </span>
      ) : (
        "Retira en tienda"
      ),
  },
  {
    headerName: "Estado",
    render: (shipping) => <ShippingStatusBadge status={shipping.status} />,
  },
  {
    headerName: "Costo de Envio",
    render: (shipping) => formatMoney(shipping.shippingCost),
  },
  {
    headerName: "Fecha de alta",
    render: (shipping) => formatDateddMMyyyy(shipping.createdAt),
  },
];

const ShippingsTable = () => {
  const pagination = usePagination();

  const [{ data: shippings, isLoading: shippingsIsLoading }] =
    useShippingsQuery({
      criteria: {
        page: pagination.page,
        size: pagination.perPage,
        sorts: [{ field: "createdAt", direction: "desc" }],
      },
      onSuccess: ({ total }) => pagination.setNumberOfItems(total),
    });

  return (
    <DataTable
      items={shippings?.results ?? []}
      columns={columns}
      isLoading={shippingsIsLoading}
      pagination={pagination}
    />
  );
};

export default ShippingsTable;
