type FbqTrackEvent =
  | "PageView"
  | "ViewContent"
  | "AddToCart"
  | "InitiateCheckout"
  | "Purchase"
  | "Lead";

interface FbqEventData {
  content_ids?: string[];
  content_name?: string;
  content_type?: "product" | "product_group";
  contents?: { id: string; quantity: number }[];
  currency?: string;
  value?: number;
  num_items?: number;
}

declare global {
  interface Window {
    fbq?: (cmd: "track", event: FbqTrackEvent, data?: FbqEventData) => void;
  }
}

export function trackPixelEvent(event: FbqTrackEvent, data?: FbqEventData) {
  if (typeof window === "undefined" || !window.fbq) return;
  window.fbq("track", event, data);
}
