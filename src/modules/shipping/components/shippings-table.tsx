import usePagination from "@/modules/shared/hooks/use-pagination";
import { useShippingsQuery } from "../queries/shipping-queries";
import DataTable, {
  DataTableColumnDef,
} from "@/modules/shared/components/data-display/data-table/data-table";
import { ShippingShipping } from "../dtos/shipping-dtos";
import { formatMoney } from "@/modules/shared/lib";
import ShippingStatusBadge from "./shipping-status-badge";
import ShippingDetailsDrawer from "./shipping-details-drawer";
import { useDisclosure } from "@/modules/shared/hooks/use-disclosure";
import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Filter } from "@/modules/shared/util/criteria";

const columns: DataTableColumnDef<ShippingShipping>[] = [
  {
    headerName: "Direccion",
    render: (shipping) => (
      <div>
        <span
          className="block max-w-48 truncate"
          title={shipping.address.lineOne}
        >
          {shipping.address.lineOne}
        </span>
        <span>Capital Federal</span>
      </div>
    ),
  },
  {
    headerName: "Correo",
    field: "carrier",
  },
  {
    headerName: "Estado",
    render: (shipping) => <ShippingStatusBadge status={shipping.status} />,
  },
  {
    headerName: "Costo de Envio",
    render: (shipping) => formatMoney(shipping.shippingCost),
  },
];
const ShippingsTable = () => {
  const pagination = usePagination();
  const [searchParams] = useSearchParams();
  const shippingId = searchParams.get("id");

  const shippingIdFilter: Filter[] = shippingId
    ? [
        {
          field: "id",
          operator: "=",
          value: shippingId,
        },
      ]
    : [];

  const [{ data: shippings, isLoading: shippingsIsLoading }] =
    useShippingsQuery({
      criteria: {
        page: pagination.page,
        size: pagination.perPage,
        sorts: [{ field: "createdAt", direction: "desc" }],
        filters: [
          { field: "type", operator: "=", value: "shipping" },
          ...shippingIdFilter,
        ],
      },
      onSuccess: ({ total }) => pagination.setNumberOfItems(total),
    });

  const { isOpen, close, open } = useDisclosure();
  const [selectedShipping, setSelectedShipping] =
    useState<ShippingShipping | null>(null);

  return (
    <>
      <DataTable
        items={(shippings?.results as ShippingShipping[]) ?? []}
        columns={columns}
        isLoading={shippingsIsLoading}
        pagination={pagination}
        onRowClick={(item) => {
          setSelectedShipping(item);
          open();
        }}
      />

      {selectedShipping && (
        <ShippingDetailsDrawer
          open={isOpen}
          onOpenChange={(shouldOpen) => (shouldOpen ? open() : close())}
          shippingId={selectedShipping.id}
        />
      )}
    </>
  );
};

export default ShippingsTable;
