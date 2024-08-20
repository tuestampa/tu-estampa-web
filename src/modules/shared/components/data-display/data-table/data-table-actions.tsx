import { DotsHorizontalIcon } from "@radix-ui/react-icons";
import { Button } from "../../ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "../../ui/dropdown-menu";

type DataTableActionsProps = {
  onDelete?: () => void;
  onEdit?: () => void;
};

const DataTableActions = ({ onEdit, onDelete }: DataTableActionsProps) => {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" className="h-8 w-8 p-0">
          <span className="sr-only">Abrir menú</span>
          <DotsHorizontalIcon className="h-4 w-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuLabel>Acciones</DropdownMenuLabel>
        {onEdit && <DropdownMenuItem onClick={onEdit}>Editar</DropdownMenuItem>}
        {onDelete && (
          <DropdownMenuItem onClick={onDelete}>Eliminar</DropdownMenuItem>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default DataTableActions;
