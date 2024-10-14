import axios from "@/modules/shared/components/axios";
import { Notification } from "../dtos/notifications-dto";
import { ConfigWithCriteria } from "@/modules/shared/util/criteria";
import { PaginatedResult } from "@/modules/shared/dtos/paginated-result";

export async function getNotifications({
  criteria,
}: ConfigWithCriteria = {}): Promise<PaginatedResult<Notification>> {
  const { data } = await axios.get<PaginatedResult<Notification>>(
    "/v1/notifications",
    { params: criteria }
  );

  return data;
}

export async function markNotificationsAsRead(ids: string[]): Promise<void> {
  await axios.post("/v1/notifications/mark-as-read", {
    ids,
  });
}
