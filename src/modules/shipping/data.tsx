import { FaShippingFast } from "react-icons/fa";
import { FaStore } from "react-icons/fa6";

export const shippingOptions = [
  {
    type: "shipping",
    label: "Quiero que me lo envien",
    icon: <FaShippingFast className="text-3xl" />,
  },
  {
    type: "pickup",
    label: "Retiro en tienda",
    icon: <FaStore className="text-3xl" />,
  },
] as const;
