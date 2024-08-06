import { ReloadIcon } from "@radix-ui/react-icons";
import { cn } from "../../lib";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "../ui/tooltip";

export interface LoadingInputError
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  refetch: () => void;
}

const LoadingInputError = ({
  className,
  refetch,
  ...props
}: LoadingInputError) => (
  <div
    className={cn(
      "h-9 w-full flex items-center justify-between border border-input rounded-md shadow-sm text-sm px-3 text-destructive",
      className
    )}
    {...props}
  >
    <span>Error al cargar la data</span>
    <TooltipProvider>
      <Tooltip delayDuration={150}>
        <TooltipTrigger asChild>
          <button
            type="button"
            className="inline-flex items-center justify-center h-full aspect-square relative -right-4"
            onClick={() => refetch()}
          >
            <ReloadIcon className="h-4 w-4" />
          </button>
        </TooltipTrigger>
        <TooltipContent>Reintentar</TooltipContent>
      </Tooltip>
    </TooltipProvider>
  </div>
);

export default LoadingInputError;
