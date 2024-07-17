import { cn } from "../../lib";
import CircularSpinner from "./circular-spinner";

export interface LoadingSurfaceProps {
  className?: string;
}

const LoadingSurface = ({ className }: LoadingSurfaceProps) => (
  <div
    className={cn("h-full w-full flex items-center justify-center", className)}
  >
    <CircularSpinner />
  </div>
);

export default LoadingSurface;
