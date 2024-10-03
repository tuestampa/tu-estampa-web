import { IoMdNotifications } from "react-icons/io";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import { BellIcon, ReaderIcon } from "@radix-ui/react-icons";

const Notification = () => (
  <div className="flex items-start p-2 border-b last-of-type:border-b-0">
    {/* <BellIcon className="w-5 h-5 text-primary/60 mr-2" /> */}
    <ReaderIcon className="w-5 h-5 text-primary/60 mr-2" />
    <div className="">
      <span className="block leading-none text-sm font-semibold mb-2">
        ¡Pedido realizado!
      </span>
      <span className="block leading-none text-xs text-gray-500">
        Hace 30 minutos
      </span>
    </div>
  </div>
);

const Notifications = () => {
  return (
    <Popover>
      <PopoverTrigger>
        <IoMdNotifications className="text-primary text-xl sm:text-2xl" />
      </PopoverTrigger>
      <PopoverContent align="end" className="w-60 p-0">
        <Notification />
        <Notification />
      </PopoverContent>
    </Popover>
  );
};

export default Notifications;
