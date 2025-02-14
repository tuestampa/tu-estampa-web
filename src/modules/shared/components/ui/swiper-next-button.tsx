import { cn } from "@/modules/shared/lib";
import { FaAngleRight } from "react-icons/fa6";

export interface SwiperNextButtonProps {
  onClick?: () => void;
  className?: string;
}

export default function SwiperNextButton({
  className,
  onClick,
}: SwiperNextButtonProps) {
  return (
    <button
      type="button"
      className={cn(
        "absolute top-1/2 z-10 -right-4 inline-flex items-center justify-center w-10 h-10 bg-main transform -translate-y-1/2 text-3xl text-white",
        className
      )}
      onClick={onClick}
    >
      <FaAngleRight />
    </button>
  );
}
