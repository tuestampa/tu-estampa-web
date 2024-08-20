import { Badge, BadgeProps } from "./badge";

export interface OrderStatusBadgeProps extends BadgeProps {
  orderStatus: "paid" | "pending" | "rejected" | "cancelled" | "delivered";
}

const OrderStatusBadge = ({ orderStatus, ...props }: OrderStatusBadgeProps) => {
  const getStatusVariant = (status: string): BadgeProps["variant"] => {
    switch (status) {
      case "paid":
        return "paid";
      case "pending":
        return "pending";
      case "rejected":
        return "rejected";
      case "cancelled":
        return "cancelled";
      case "delivered":
        return "delivered";
      default:
        return "default";
    }
  };

  const getStatusText = (status: string): string => {
    switch (status) {
      case "paid":
        return "Pagado";
      case "pending":
        return "Pendiente";
      case "rejected":
        return "Rechazado";
      case "cancelled":
        return "Cancelado";
      case "delivered":
        return "Entregado";
      default:
        return "Desconocido";
    }
  };

  return (
    <Badge variant={getStatusVariant(orderStatus)} {...props}>
      {getStatusText(orderStatus)}
    </Badge>
  );
};

export default OrderStatusBadge;
