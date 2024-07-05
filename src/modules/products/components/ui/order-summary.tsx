import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/modules/shared/components/ui/select";
import { Textarea } from "@/modules/shared/components/ui/text-area";

const OrderSummary = () => {
  return (
    <div className="max-w-md mx-auto p-2">
      <h2 className="text-xl font-bold text-primary mb-4">
        Resumen de tu pedido
      </h2>
      <div className="mb-4">
        <div className="font-semibold">Gorras con red personalizadas</div>
        <div>Unidades: 1,150</div>
        <div>Talla: L</div>
        <div>
          Color primario:{" "}
          <span className="inline-block w-4 h-4 bg-black ml-2"></span>
        </div>
        <div>
          Color secundario:{" "}
          <span className="inline-block w-4 h-4 bg-white ml-2 border"></span>
        </div>
        <div>Logo:</div>
        <div className="flex">
          <img src="/src/assets/logo.png" alt="Logo" className="w-40 h-40" />
          <div className="mb-4">
            <Select>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Posicion del Logo" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="arriba">Arriba</SelectItem>
                <SelectItem value="abajo">Abajo</SelectItem>
                <SelectItem value="centro">Centro</SelectItem>
              </SelectContent>
            </Select>
            <div className="mb-4">
              <div>
                <Textarea placeholder="Nota" id="message" />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="mb-4">
        <div className="font-semibold">
          Técnica: <span className="font-normal">Impresión DTG</span>
        </div>
        <div className="text-xl font-bold text-gray-900">TOTAL: $4,025</div>
      </div>
      <div className="mt-4">
        <p className="text-black">
          Si quieres editar algún aspecto de tu pedido haz clic aquí
        </p>
      </div>
    </div>
  );
};

export default OrderSummary;
