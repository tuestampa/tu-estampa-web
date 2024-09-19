import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/modules/shared/lib";
import { mapShippingStatusToText, ShippingStatus } from "../dtos/shipping-dtos";
import { Badge } from "@/modules/shared/components/ui/badge";

const badgeVariants = cva(
  "inline-flex items-center rounded-md border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
  {
    variants: {
      status: {
        pending: "border-transparent bg-yellow-500 text-white shadow",
        prepared: "border-transparent bg-blue-500 text-white shadow",
        "imposible-to-prepare":
          "border-transparent bg-red-500 text-white shadow",
        "ready-to-collect": "border-transparent bg-blue-500 text-white shadow",
        "in-distribution": "border-transparent bg-blue-500 text-white shadow",
        delivered: "border-transparent bg-green-500 text-white shadow",
        canceled: "border-transparent bg-red-500 text-white shadow",
        damaged: "border-transparent bg-red-500 text-white shadow",
        "imposible-to-deliver":
          "border-transparent bg-red-500 text-white shadow",
        rejected: "border-transparent bg-red-500 text-white shadow",
      } satisfies Record<ShippingStatus, string>,
    },
    defaultVariants: {
      status: "pending",
    },
  }
);

export interface ShippingStatusBadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

const ShippingStatusBadge = ({
  status = "pending",
  className,
  ...props
}: ShippingStatusBadgeProps) => {
  return (
    <Badge {...props} className={cn(badgeVariants({ status }), className)}>
      {mapShippingStatusToText(status!)}
    </Badge>
  );
};

export default ShippingStatusBadge;
