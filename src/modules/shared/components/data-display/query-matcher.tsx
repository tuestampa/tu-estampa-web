import LoadingSurface from "../ui/loading-surface";
import { Button } from "../ui/button";
import { ReloadIcon } from "@radix-ui/react-icons";
import { UseQueryResult } from "@tanstack/react-query";
import { cn, exhaustiveSwitch } from "../../lib";

export interface QueryMatcherProps<T> {
  queryResult: UseQueryResult<T>;
  children: (data: T) => React.ReactNode;
  loadingFallback?: React.ReactNode;
  errorFallback?: (props: {
    refetch: () => void;
    error: Error;
  }) => React.ReactNode | React.ReactNode;
}

export const ErrorFallback = ({
  refetch,
  hideText,
  className,
}: {
  refetch: () => void;
  hideText?: boolean;
  className?: string;
}) => (
  <div
    className={cn(
      "h-56 flex flex-col items-center justify-center space-y-3",
      className
    )}
  >
    {!hideText && (
      <p className="text-xl text-primary">Error al cargar la data</p>
    )}
    <Button type="button" onClick={() => refetch()}>
      <ReloadIcon className="mr-2 h-4 w-4" /> Reintentar
    </Button>
  </div>
);

const QueryMatcher = <T,>({
  queryResult,
  children,
  loadingFallback = <LoadingSurface className="h-56" />,
  errorFallback = (props) => <ErrorFallback {...props} />,
}: QueryMatcherProps<T>) => {
  switch (queryResult.status) {
    case "pending":
      return loadingFallback;
    case "error":
      console.error("[QueryMatcher] ", queryResult.error);
      return typeof errorFallback === "function"
        ? errorFallback({
            refetch: queryResult.refetch,
            error: queryResult.error,
          })
        : errorFallback;
    case "success":
      return children(queryResult.data as T);
    default:
      exhaustiveSwitch(queryResult);
  }
};

export default QueryMatcher;
