import { OrderListingDto } from "@/modules/my-account/dtos/orders";
import { Badge } from "./badge";

import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/modules/shared/lib";

const badgeVariants = cva(
  "inline-flex items-center rounded-md border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
  {
    variants: {
      status: {
        processing: "border-transparent bg-yellow-500 text-white shadow",
        manufacturing: "border-transparent bg-blue-400 text-white shadow",
        cancelled: "border-transparent bg-red-700 text-white shadow",
        shipping: "border-transparent bg-cyan-600 text-white shadow",
        completed: "border-transparent bg-green-700 text-white shadow",
      } satisfies Record<OrderListingDto["status"], string>,
    },
    defaultVariants: {
      status: "processing",
    },
  }
);

export interface OrderStatusBadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

const OrderStatusBadge = ({
  status = "processing",
  className,
  ...props
}: OrderStatusBadgeProps) => {
  const getStatusText = (status: OrderListingDto["status"]): string => {
    switch (status) {
      case "completed":
        return "Completada";
      case "processing":
        return "Procesando";
      case "cancelled":
        return "Cancelado";
      case "manufacturing":
        return "En Fabricación";
      case "shipping":
        return "Enviando";
    }
  };

  return (
    <Badge {...props} className={cn(badgeVariants({ status }), className)}>
      {getStatusText(status!)}
    </Badge>
  );
};

export default OrderStatusBadge;
