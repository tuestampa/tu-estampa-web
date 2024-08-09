import { Skeleton } from "../ui/skeleton";

const LoadingInput = ({
  className = "h-9 w-full",
  ...props
}: React.HTMLAttributes<HTMLDivElement>) => (
  <Skeleton className={className} {...props} />
);

export default LoadingInput;
