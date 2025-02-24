import { PaymentStatus } from "@/modules/my-account/dtos/orders";
import { Badge } from "./badge";

import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/modules/shared/lib";

const badgeVariants = cva(
  "inline-flex items-center rounded-md border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
  {
    variants: {
      status: {
        pending: "border-transparent bg-yellow-500 text-white shadow",
        approved: "border-transparent bg-green-700 text-white shadow",
        authorized: "border-transparent bg-green-700 text-white shadow",
        in_process: "border-transparent bg-blue-700 text-white shadow",
        in_mediation: "border-transparent bg-yellow-700 text-white shadow",
        rejected: "border-transparent bg-red-700 text-white shadow",
        cancelled: "border-transparent bg-red-700 text-white shadow",
        refunded: "border-transparent bg-red-700 text-white shadow",
        charged_back: "border-transparent bg-red-700 text-white shadow",
      } satisfies Record<PaymentStatus, string>,
    },
    defaultVariants: {
      status: "pending",
    },
  }
);

export interface PaymentStatusBadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

const PaymentStatusBadge = ({
  status = "pending",
  className,
  ...props
}: PaymentStatusBadgeProps) => {
  const getStatusText = (status: PaymentStatus): string => {
    switch (status) {
      case "pending":
        return "Pendiente";
      case "approved":
        return "Aprobado";
      case "authorized":
        return "Autorizado";
      case "in_process":
        return "Procesando";
      case "in_mediation":
        return "En mediación";
      case "rejected":
        return "Rechazado";
      case "cancelled":
        return "Cancelado";
      case "refunded":
        return "Reembolsado";
      case "charged_back":
        return "Contracargo";
    }
  };

  return (
    <Badge {...props} className={cn(badgeVariants({ status }), className)}>
      {getStatusText(status!)}
    </Badge>
  );
};

export default PaymentStatusBadge;
