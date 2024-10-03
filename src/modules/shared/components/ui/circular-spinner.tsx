import { CgSpinner } from "react-icons/cg";
import { cn } from "../../lib";

const CircularSpinner = ({ className }: { className?: string }) => (
  <CgSpinner className={cn("text-8xl animate-spin text-primary", className)} />
);

export default CircularSpinner;
