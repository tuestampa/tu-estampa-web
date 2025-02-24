export type NotificationType =
  | "order-placed"
  | "order-status-change"
  | "payment-approved"
  | "shipping-tracking-change";

export interface Notification {
  id: string;
  type: NotificationType;
  title: string;
  content: Record<string, any> | null;
  isRead: boolean;
  createdAt: Date;
}
