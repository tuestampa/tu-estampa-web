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

export interface Shipping {
  id: string;
  status: "pending" | "cancelled" | "shipping" | "completed";
  shippingCost: number;
  customerId: string;
  type: "pickup" | "shipping";
}
