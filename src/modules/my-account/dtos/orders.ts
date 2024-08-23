export interface Order {
  id: string;
  orderNumber: string;
  status: "processing" | "cancelled" | "completed";
  address: { id: string; name: string } | null;
  store: { id: string; name: string; logo: string };
  shippingCost: number;
  total: number;
  createdAt: Date;
}
