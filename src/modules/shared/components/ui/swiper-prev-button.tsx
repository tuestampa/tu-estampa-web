import { cn } from "@/modules/shared/lib";
import { FaAngleLeft } from "react-icons/fa6";

export interface SwiperPrevButtonProps {
  onClick?: () => void;
  className?: string;
}

export default function SwiperPrevButton({
  className,
  onClick,
}: SwiperPrevButtonProps) {
  return (
    <button
      type="button"
      className={cn(
        "absolute top-1/2 z-10 -left-4 inline-flex items-center justify-center w-10 h-10 bg-main transform -translate-y-1/2 text-3xl text-white",
        className
      )}
      onClick={onClick}
    >
      <FaAngleLeft />
    </button>
  );
}
