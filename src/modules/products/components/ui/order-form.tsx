import { Checkbox } from "@/modules/shared/components/ui/checkbox";
import { Input } from "@/modules/shared/components/ui/input";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/modules/shared/components/ui/select";
import { MdCreditCard } from "react-icons/md";

const OrderForm = () => {
  return (
    <div className="max-w-md mx-auto p-2">
      <p className=" text-primary text-xl font-semibold  mb-6">
        Datos de contacto
      </p>
      <Input type="email" placeholder="Correro Electronico" className="mb-4" />
      <div className="flex items-center space-x-2">
        <Checkbox id="terms" />
        <label
          htmlFor="terms"
          className="text-sm font-medium leading-none text-gray-600 peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
        >
          Quiero recibir ofertas y novedades por mail
        </label>
      </div>
      <div>
        <p className=" text-primary text-xl font-semibold  mt-10">
          Datos de Facturacion
        </p>
        <div className="flex mt-2 mb-2">
          <Input type="name" placeholder="Nombre" />
          <Input type="lastname" placeholder="Apellido" />
        </div>
        <div>
          <Input type="lastname" placeholder="DNI o CUIL" className="mb-2" />
          <Input type="lastname" placeholder="Telefono" />
        </div>
      </div>
      <div>
        <p className=" text-primary text-xl font-semibold  mt-10">Entrega</p>
        <p className=" text-gray-600 text-base font-semibold  mt-4">
          ¿Como quieres recibir tu pedido?
        </p>
        <Select>
          <SelectTrigger>
            <SelectValue placeholder="Select a fruit" />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              <SelectLabel>Metodos de envio</SelectLabel>
              <SelectItem value="apple">Quiero que me los envien</SelectItem>
              <SelectItem value="banana">Retiro en tienda</SelectItem>
              <SelectItem value="blueberry">Delivery</SelectItem>
            </SelectGroup>
          </SelectContent>
        </Select>
      </div>
      <div className="mt-6">
        <p className="text-primary text-xl font-semibold mb-6 ">
          Medio de Pago
        </p>
        <div className="relative w-full shadcn-shadow">
          <MdCreditCard
            className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500"
            size={24}
          />
          <Input
            type="text"
            placeholder="Mercado Pago"
            className="pl-10 pr-3 py-2 border border-gray-300 rounded-lg w-full focus:outline-none focus:border-purple-500 shadcn-input"
          />
        </div>
      </div>
    </div>
  );
};

export default OrderForm;
