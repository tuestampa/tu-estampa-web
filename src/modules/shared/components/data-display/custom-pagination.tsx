import { FaChevronRight, FaChevronLeft } from "react-icons/fa";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import { Button } from "../ui/button";
import generateArray from "../../util/generate-array";
import { UsePaginationReturn } from "../../hooks/use-pagination";

export interface CustomPaginationProps {
  paginationData: UsePaginationReturn;
}

const CustomPagination = ({ paginationData }: CustomPaginationProps) => {
  return (
    <div className="flex justify-between items-center">
      <div className="flex items-center space-x-2">
        <p className="text-sm">Filas por página</p>
        <Select
          value={String(paginationData.perPage)}
          onValueChange={(value) => paginationData.setPerPage(+value)}
        >
          <SelectTrigger className="w-16">
            <SelectValue placeholder="Cantidad" />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              <SelectItem value="5">5</SelectItem>
              <SelectItem value="10">10</SelectItem>
              <SelectItem value="15">15</SelectItem>
              <SelectItem value="20">20</SelectItem>
              <SelectItem value="50">50</SelectItem>
              <SelectItem value="100">100</SelectItem>
            </SelectGroup>
          </SelectContent>
        </Select>
      </div>

      <div className="flex items-center space-x-2">
        <div className="flex items-center space-x-2">
          <p className="text-sm">Página</p>

          <Select
            defaultValue={String(paginationData.page)}
            onValueChange={(value) => paginationData.goToPage(+value)}
          >
            <SelectTrigger className="w-16">
              <SelectValue placeholder="Cantidad" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                {generateArray(paginationData.numberOfPages || 1).map((n) => (
                  <SelectItem key={n} value={String(n)}>
                    {n}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>

        <div className="flex items-center space-x-2">
          <Button
            variant="outline"
            size="icon"
            className="rounded-full"
            onClick={paginationData.goToPrevPage}
            disabled={!paginationData.canGoToPrevPage}
          >
            <FaChevronLeft />
          </Button>
          <Button
            variant="outline"
            size="icon"
            className="rounded-full"
            onClick={paginationData.goToNextPage}
            disabled={!paginationData.canGoToNextPage}
          >
            <FaChevronRight />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default CustomPagination;
