export interface ShippingMethod {
  type: "pickup" | "shipping";
  label: string;
}

export interface ShippingQuotationDto {
  carrier: {
    id: string;
    name: string;
    hasBranches: boolean;
    requiresLegalReceipt: boolean;
    allowsInsurance: boolean;
    usesEnvioPackDistribution: boolean;
  };
  dispatch: "D" | "S";
  mode: "D" | "S";
  service: "N"; // | "P" | "X" | "R";
  weightFrom: string;
  weightTo: string;
  value: number;
  deliveryHours: number;
  compliance?: number;
  anomalies?: number;
  usesExtendedZone: boolean;
  shippingCost: number;
  extraDistributionCost: number;
  extendedZoneCost: number;
  showExtendedZone: boolean;
  collectionValue: number;
  crossdockValue: number;
  distributionValue: number;
  fee: number;
  feePercentage: number;
  valueWithFee: number;
}

export interface ShippingResponse {
  type: "shipping";
  quotations: ShippingQuotationDto[];
}

export interface PickupResponse {
  type: "pickup";
  value: number;
  storeAddress: {
    lineOne: string;
    lineTwo: string | null;
    postalCode: string;
    city: { id: string; name: string };
  };
}

export type ShippingStatus =
  | "pending"
  | "prepared"
  | "imposible-to-prepare"
  | "ready-to-collect"
  | "in-distribution"
  | "delivered"
  | "canceled"
  | "damaged"
  | "imposible-to-deliver"
  | "rejected";

const statusMap: Record<ShippingStatus, string> = {
  pending: "Pendiente",
  prepared: "Preparados",
  "imposible-to-prepare": "Imposibles de Preparar",
  "ready-to-collect": "Listo para Colectar",
  "in-distribution": "En Distribución",
  delivered: "Entregado",
  canceled: "Cancelado",
  damaged: "Siniestrado",
  "imposible-to-deliver": "Imposible de Entrega",
  rejected: "Rechazados",
} as const;

export function mapShippingStatusToText(status: ShippingStatus): string {
  return statusMap[status] ?? "---";
}

export type Shipping = {
  id: string;
  status: ShippingStatus;
  shippingCost: number;
  customerId: string;
  createdAt: string;
  tag: string | null;
} & (
  | { type: "pickup"; address: null; carrier: null }
  | {
      type: "shipping";
      address: {
        lineOne: string;
        lineTwo?: string;
        city: string;
        postalCode: string;
      };
      carrier: string;
    }
);

export type ShippingShipping = Extract<Shipping, { type: "shipping" }>;

export interface ShippingDetails {
  id: string;
  status: ShippingStatus;
  shippingCost: number;
  shippingInfo: {
    lineOne: string;
    lineTwo: string | null;
    city: string;
    postalCode: string;
    carrierId: string;
    carrierName: string;
  };
  packages: {
    productId: string;
    productName: string;
    productImage: string;
    weightInGrams: number;
    dimensions: {
      widthInCentimeters: number;
      heightInCentimeters: number;
      lengthInCentimeters: number;
    };
    quantity: number;
  }[];
  order: {
    id: string;
    orderNumber: string;
    subTotal: number;
    shippingCost: number;
    total: number;
    createdAt: string;
  };
  tracking: { date: string; message: string; code: string }[];
}

export interface ShippingQuotationV2Dto {
  carrier: string;
  service: string;
  cost: number;
  fee: number;
  feePercentage: number;
  costWithFee: number;
}
