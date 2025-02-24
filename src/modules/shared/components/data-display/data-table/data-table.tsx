import { ReactNode } from "react";
import { CgSpinner } from "react-icons/cg";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../../ui/table";
import DataTableActions from "./data-table-actions";
import { UsePaginationReturn } from "@/modules/shared/hooks/use-pagination";
import CustomPagination from "../custom-pagination";
import { get } from "lodash";
import { cn } from "@/modules/shared/lib";

export type DataTableColumnDef<T> = {
  headerName: string;
} & (
  | { field: keyof T; defaultValue?: string }
  | { render: (item: T) => ReactNode }
);

type DataTableProps<T extends Record<string, any>> = {
  items: T[];
  keyName?: keyof T;
  columns: DataTableColumnDef<T>[];
  isLoading?: boolean;
  pagination?: UsePaginationReturn;
  onDelete?: (item: T) => void;
  onEdit?: (item: T) => void;
  onRowClick?: (item: T) => void;
};

const DataTable = <T extends Record<string, any>>({
  items,
  columns,
  keyName = "id",
  isLoading = false,
  pagination,
  onDelete,
  onEdit,
  onRowClick,
}: DataTableProps<T>) => {
  const showActionsColumn = onDelete || onEdit;

  return (
    <div>
      {isLoading ? (
        <div className="h-96 flex flex-col items-center justify-center space-y-3 text-primary">
          <div>
            <CgSpinner className="text-8xl animate-spin" />
          </div>
          <p className="text-xl font-semibold">Cargando...</p>
        </div>
      ) : (
        <Table>
          <TableHeader>
            <TableRow>
              {pagination && <TableHead>#</TableHead>}
              {columns.map(({ headerName }) => (
                <TableHead key={headerName}>{headerName}</TableHead>
              ))}
              {showActionsColumn && (
                <TableHead className="text-right">Acciones</TableHead>
              )}
            </TableRow>
          </TableHeader>

          <TableBody>
            {items.map((item, i) => (
              <TableRow
                key={item[keyName]}
                className={cn(onRowClick && "hover:bg-blue-100 cursor-pointer")}
                role={onRowClick ? "button" : undefined}
                onClick={() => onRowClick?.(item)}
              >
                {pagination && (
                  <TableCell>
                    {i + 1 + pagination.perPage * (pagination.page - 1)}
                  </TableCell>
                )}
                {columns.map(({ headerName, ...column }) => (
                  <TableCell key={headerName}>
                    {"render" in column
                      ? column.render(item)
                      : get(item, column.field, column.defaultValue)}
                  </TableCell>
                ))}
                {showActionsColumn && (
                  <TableCell className="text-right">
                    <DataTableActions
                      onEdit={onEdit?.bind(null, item)}
                      onDelete={onDelete?.bind(null, item)}
                    />
                  </TableCell>
                )}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )}
      {pagination && (
        <div className="mt-3">
          <CustomPagination paginationData={pagination} />
        </div>
      )}
    </div>
  );
};

export default DataTable;
