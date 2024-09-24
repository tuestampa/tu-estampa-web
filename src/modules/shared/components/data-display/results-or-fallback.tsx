import { MdOutlineSearchOff } from "react-icons/md";

export interface ResultsOrFallbackProps {
  hasItems: boolean;
}

const ResultsOrFallback = ({
  hasItems,
  children,
}: React.PropsWithChildren<ResultsOrFallbackProps>) => {
  return hasItems ? (
    children
  ) : (
    <div className="flex flex-col items-center justify-center h-72">
      <MdOutlineSearchOff className="text-8xl text-gray-600" />
      <p className="text-2xl">
        No se encontraron resultados, intenta cambiar los filtros de búsqueda.
      </p>
    </div>
  );
};

export default ResultsOrFallback;
