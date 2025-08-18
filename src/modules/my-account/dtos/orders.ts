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

export type OrderStatus =
  | "processing"
  | "manufacturing"
  | "shipping"
  | "cancelled"
  | "completed";

export interface OrderListingDto {
  id: string;
  orderNumber: string;
  status: OrderStatus;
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

export type PaymentMethodType = "mercado_pago";

export interface OrderDetails {
  id: string;
  orderNumber: string;
  status: OrderStatus;
  shippingCost: number;
  subTotal: number;
  total: number;
  createdAt: string;
  payment: {
    id: string;
    amount: number;
    status: PaymentStatus;
    type: PaymentMethodType;
  };
  billingInfo: {
    email: string;
    firstName: string;
    lastName: string;
    city: string;
    phoneNumber: string;
  };
  items: {
    itemNumber: number;
    quantity: number;
    productId: string;
    productName: string;
    productImage: string;
    productPrice: number;
    logo: string;
    variantAttributes: {
      attributeId: string;
      attributeName: string;
      attributeType: "label" | "color";
      optionName: string;
      optionValue: string;
    }[];
    printingTechnique: {
      id: string;
      name: string;
    };
    logoPosition: {
      id: string;
      name: string;
    };
    notes: string | null;
  }[];
  shipping: {
    id: string;
  } & (
    | {
        type: "pickup";
        pickupAddress: {
          lineOne: string;
          lineTwo: string | null;
          city: { id: string; name: string };
          postalCode: string;
        };
      }
    | {
        type: "shipping";
        shippingAddress: {
          lineOne: string;
          lineTwo: string | null;
          city: { id: string; name: string };
          postalCode: string;
        };
      }
  );
  store: {
    id: string;
    logo: string;
    name: string;
  };
  customer: {
    id: string;
    firstName: string;
    lastName: string;
  };
}
