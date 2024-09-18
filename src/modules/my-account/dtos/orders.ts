export type PaymentStatus =
  | "pending"
  | "approved"
  | "authorized"
  | "in_process"
  | "in_mediation"
  | "rejected"
  | "cancelled"
  | "refunded"
  | "charged_back";

export interface OrderListingDto {
  id: string;
  orderNumber: string;
  status: "processing" | "cancelled" | "completed";
  address: { id: string; name: string } | null;
  store: { id: string; name: string; logo: string };
  shippingCost: number;
  total: number;
  createdAt: Date;
  payment: {
    id: string;
    status: PaymentStatus;
    amount: number;
  };
}
