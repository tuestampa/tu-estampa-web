import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "../../../shared/components/ui/popover";
import { useNotifications } from "../../queries/notification-queries";
import QueryMatcher from "@/modules/shared/components/data-display/query-matcher";
import {
  Notification as NotificationDto,
  NotificationType,
} from "../../dtos/notifications-dto";
import { match } from "ts-pattern";
import { CiMoneyCheck1 } from "react-icons/ci";
import { cn, formatDistanceEs } from "@/modules/shared/lib";
import { LuClipboardList } from "react-icons/lu";
import { FaShippingFast } from "react-icons/fa";
import { Link } from "react-router-dom";
import CircularSpinner from "@/modules/shared/components/ui/circular-spinner";
import { MdNotifications, MdNotificationsActive } from "react-icons/md";
import { useEffect } from "react";
import { env } from "@/modules/shared/config/env";
import { useAuth } from "@/modules/auth/context/auth-context";
import { useToast } from "@/modules/shared/components/ui/use-toast";
import { ReloadIcon } from "@radix-ui/react-icons";
import { useMutation } from "@tanstack/react-query";
import { markNotificationsAsRead } from "../../api/notifications-api";
import { ScrollArea } from "@/modules/shared/components/ui/scroll-area";

const NotificationIcon = ({ type }: { type: NotificationType }) =>
  match(type)
    .with("payment-approved", () => (
      <CiMoneyCheck1 className="text-2xl text-primary/60 leading-none mr-2" />
    ))
    .with("shipping-tracking-change", () => (
      <FaShippingFast className="text-2xl text-primary/60 leading-none mr-2" />
    ))
    .with("order-placed", () => (
      <LuClipboardList className="text-2xl text-primary/60 leading-none mr-2" />
    ))
    .with("order-status-change", () => (
      <LuClipboardList className="text-2xl text-primary/60 leading-none mr-2" />
    ))
    .exhaustive();

const Notification = ({ notification }: { notification: NotificationDto }) => {
  const to = match(notification)
    .with(
      { type: "order-placed" },
      (notification) =>
        `/mi-cuenta/pedidos?orderNumber=${notification.content!.orderNumber}`
    )
    .with(
      { type: "order-status-change" },
      (notification) =>
        `/mi-cuenta/pedidos?orderNumber=${notification.content!.orderNumber}`
    )
    .with(
      { type: "payment-approved" },
      (notification) =>
        `/mi-cuenta/pedidos?orderNumber=${notification.content!.orderNumber}`
    )
    .with(
      { type: "shipping-tracking-change" },
      (notification) =>
        `/mi-cuenta/envios?id=${notification.content!.shippingId}`
    )
    .exhaustive();

  return (
    <Link
      to={to}
      className={cn(
        "flex items-start p-2 border-b last-of-type:border-b-0",
        !notification.isRead && "bg-primary/10"
      )}
    >
      <NotificationIcon type={notification.type} />
      <div className="">
        <span className="block leading-none text-sm font-semibold mb-2">
          {notification.title}
        </span>
        <span className="block leading-none text-xs text-gray-500">
          {formatDistanceEs(notification.createdAt)}
        </span>
      </div>
    </Link>
  );
};

const Notifications = () => {
  const { user } = useAuth();
  const userId = user!.id;
  const { toast } = useToast();

  // TODO: infinite scroll
  const [notificationsResult, { invalidateQuery }] = useNotifications({
    criteria: {
      sorts: [{ field: "createdAt", direction: "desc" }],
    },
  });

  useEffect(() => {
    const eventSource = new EventSource(
      `${env.VITE_WEB_API_URL}/sse/notifications`
    );
    const handler = (event: MessageEvent) => {
      const data: {
        title: string;
        type: NotificationType;
        data: Record<string, any>;
      } = JSON.parse(event.data);
      invalidateQuery();
      toast({
        title: data.title,
      });
    };
    eventSource.addEventListener(userId, handler);
    () => {
      eventSource.close();
      eventSource.removeEventListener(userId, handler);
    };
  }, [userId]);

  const markNotificationsAsReadMutation = useMutation({
    mutationFn: markNotificationsAsRead,
    onSuccess: invalidateQuery,
  });

  return (
    <QueryMatcher
      queryResult={notificationsResult}
      loadingFallback={<CircularSpinner className="text-2xl" />}
      errorFallback={({ refetch }) => (
        <button type="button" onClick={refetch}>
          <ReloadIcon className="h-5 w-5 text-primary" />
        </button>
      )}
    >
      {({ results: notifications }) => (
        <Popover
          onOpenChange={(open) => {
            if (!open || markNotificationsAsReadMutation.isPending) {
              return;
            }

            markNotificationsAsReadMutation.mutate(
              notifications.filter((n) => !n.isRead).map((n) => n.id)
            );
          }}
        >
          <PopoverTrigger className="relative" title="Notificaciones">
            {notifications.some((noti) => !noti.isRead) ? (
              <MdNotificationsActive className="text-primary text-xl sm:text-2xl" />
            ) : (
              <MdNotifications className="text-primary text-xl sm:text-2xl" />
            )}
          </PopoverTrigger>
          <PopoverContent
            align="end"
            // className="w-72 p-0 overflow-hidden"
            asChild
          >
            <ScrollArea className="h-72 w-72 p-0 overflow-hidden rounded-md border">
              {notifications.length === 0 && (
                <div className="p-2 text-center">No tienes notificaciones</div>
              )}
              {notifications.map((notification) => (
                <Notification
                  key={notification.id}
                  notification={notification}
                />
              ))}
            </ScrollArea>
          </PopoverContent>
        </Popover>
      )}
    </QueryMatcher>
  );
};

export default Notifications;
