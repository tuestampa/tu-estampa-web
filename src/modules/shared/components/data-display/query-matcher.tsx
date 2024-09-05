import { P, match } from "ts-pattern";
import LoadingSurface from "../ui/loading-surface";
import { Button } from "../ui/button";
import { ReloadIcon } from "@radix-ui/react-icons";
import { UseQueryResult } from "@tanstack/react-query";
import { cn } from "../../lib";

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
  return match(queryResult)
    .with({ status: "pending" }, () => loadingFallback)
    .with(
      {
        status: "error",
        refetch: P.select("refetch"),
        error: P.select("error"),
      },
      ({ refetch, error }) =>
        typeof errorFallback === "function"
          ? errorFallback({ refetch, error })
          : errorFallback
    )
    .with({ status: "success", data: P.select() }, (data) =>
      children(data as T)
    )
    .exhaustive();
};

export default QueryMatcher;
