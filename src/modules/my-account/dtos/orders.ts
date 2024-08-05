export interface Order {
  id: number;
  ordernumber: string;
  address: string;
  clientId: string;
  storeId: string;
  total: number;
  paymentMethodCode: string;
  orderStatus: "cancelled" | "pending" | "paid" | "delivered" | "rejected";
}
