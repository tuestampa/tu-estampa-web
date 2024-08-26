export interface PaymentMethod {
  id: string;
  type: "mercado_pago";
  name: string;
  image: string;
  isActive: boolean;
  createdAt: Date;
}

export type PaymentMethodType = PaymentMethod["type"];
