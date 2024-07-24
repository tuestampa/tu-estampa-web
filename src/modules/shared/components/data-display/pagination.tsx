import { FC } from "react";
import { FaChevronRight, FaChevronLeft } from "react-icons/fa";
import { cn } from "../../lib";

const getPaginationPages = (totalPages: number, currentPage: number) => {
  // Minimum number of buttons to display
  const numButtons = 10;

  // Calculate the start and end page numbers
  let startPage = Math.max(1, currentPage - Math.floor(numButtons / 2));
  let endPage = startPage + numButtons - 1;

  // Adjust if the end page exceeds totalPages
  if (endPage > totalPages) {
    endPage = totalPages;
    startPage = Math.max(1, endPage - numButtons + 1);
  }

  // Create the pages array
  const pages = Array.from(
    { length: endPage - startPage + 1 },
    (_, i) => startPage + i
  );
  return pages;
};

interface PaginationProps {
  totalPages: number;
  currentPage: number;
  onPageChange: (page: number) => void;
}

const Pagination: FC<PaginationProps> = ({
  totalPages,
  currentPage,
  onPageChange,
}) => {
  const pages = getPaginationPages(totalPages, currentPage);

  return (
    <div className="flex items-center justify-center space-x-2 w-full">
      <button
        aria-label="Anterior"
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className={`w-8 h-8 rounded-md flex items-center justify-center shadow-sm bg-white text-black border ${
          currentPage === 1 ? "cursor-not-allowed opacity-50" : ""
        }`}
      >
        <FaChevronLeft />
      </button>
      {pages.map((page) => (
        <button
          key={page}
          aria-label={`Página ${page}`}
          onClick={() => onPageChange(page)}
          className={cn(
            "w-8 h-8 rounded-md flex items-center justify-center shadow-sm bg-white text-black border",
            page === currentPage && "bg-primary text-white"
          )}
        >
          {page}
        </button>
      ))}
      <button
        aria-label="Siguiente"
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className={`w-8 h-8 rounded-md flex items-center justify-center shadow-sm bg-white text-black border ${
          currentPage === totalPages ? "cursor-not-allowed opacity-50" : ""
        }`}
      >
        <FaChevronRight />
      </button>
    </div>
  );
};

export default Pagination;
