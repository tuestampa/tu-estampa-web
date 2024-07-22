import { useState, FC } from "react";
import { useQuery } from "@tanstack/react-query";
import { FaChevronRight, FaChevronLeft } from "react-icons/fa";
import { getProducts } from "@/modules/products/api/products-api";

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
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1).slice(
    Math.max(0, currentPage - 3),
    currentPage + 2
  );

  return (
    <div className="flex items-center space-x-2">
      <button
        aria-label="Previous page"
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className={`ml-2 ${
          currentPage === 1 ? "cursor-not-allowed opacity-50" : ""
        }`}
      >
        <FaChevronLeft />
      </button>
      {pages.map((page) => (
        <button
          key={page}
          aria-label={`Page ${page}`}
          onClick={() => onPageChange(page)}
          className={`w-8 h-8 rounded-full flex items-center justify-center ${
            page === currentPage
              ? "bg-primary text-white"
              : "bg-white text-black border"
          }`}
        >
          {page}
        </button>
      ))}
      <button
        aria-label="Next page"
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className={`ml-2 ${
          currentPage === totalPages ? "cursor-not-allowed opacity-50" : ""
        }`}
      >
        <FaChevronRight />
      </button>
    </div>
  );
};

const PaginationComponent: FC = () => {
  const [currentPage, setCurrentPage] = useState<number>(1);
  const { data, isLoading, error } = useQuery({
    queryKey: ["products", currentPage],
    queryFn: () =>
      getProducts({ criteria: { page: currentPage, pageSize: 10 } }),
  });

  const totalPages = data ? data.totalPages : 0;

  const handlePageChange = (page: number) => {
    if (page > 0 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  if (isLoading) return <div>Cargando...</div>;
  if (error) return <div>Error al cargar los productos</div>;

  return (
    <div className="flex flex-col items-center mt-10">
      <div>{/* Renderizar productos aquí */}</div>
      <Pagination
        totalPages={totalPages}
        currentPage={currentPage}
        onPageChange={handlePageChange}
      />
    </div>
  );
};

export default PaginationComponent;
