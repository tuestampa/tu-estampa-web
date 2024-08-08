import React, { useState, useEffect } from "react";
import { Button } from "@/modules/shared/components/ui/button";
import { Input } from "@/modules/shared/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/modules/shared/components/ui/select";
import { Textarea } from "@/modules/shared/components/ui/text-area";
import CardHelp from "../components/cardhelp";
import { getHelpCategories, HelpCategory } from "../hooks/helpService";

export interface HelpCenterFormProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {}

const HelpCenterForm = ({ className, ...props }: HelpCenterFormProps) => {
  const [helpcategories, setHelpCategories] = useState<HelpCategory[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const data = await getHelpCategories();
        setHelpCategories(Array.isArray(data) ? data : []);
        setLoading(false);
      } catch (err) {
        setError("Error al cargar las categorías de ayuda");
        setLoading(false);
      }
    };

    fetchCategories();
  }, []);

  if (loading) return <div>Cargando...</div>;
  if (error) return <div>{error}</div>;
  return (
    <div className={`container mx-auto p-6 ${className}`} {...props}>
      <h1 className="text-center text-4xl font-bold mb-6">
        Centro de Ayuda Tuestampa
      </h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="flex justify-center">
          <img
            src="/src/assets/peoplelaptop.png"
            alt="Centro de Ayuda"
            width={500}
            height={400}
            className="rounded-md"
          />
        </div>
        <div>
          <form className="space-y-4">
            <Select>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Tipo de solicitud" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="shop">Comprar</SelectItem>
                <SelectItem value="sales">Vender</SelectItem>
                <SelectItem value="delivery">Delivery</SelectItem>
              </SelectContent>
            </Select>
            <Input
              type="text"
              placeholder="Nombre Completo"
              className="w-full"
            />
            <Input type="email" placeholder="Email*" className="w-full" />
            <Input type="tel" placeholder="Telefono*" className="w-full" />
            <Textarea
              placeholder="Dejanos tu comentario"
              className="w-full h-32"
            ></Textarea>
            <div className=" flex justify-end">
              <Button type="submit" className="bg-primary">
                Enviar
              </Button>
            </div>
          </form>
        </div>
      </div>
      <div className="container mt-6">
        <div className="grid grid-cols-2 gap-6">
          {Array.isArray(helpcategories) && helpcategories.length > 0 ? (
            helpcategories.map((helpcategory) => (
              <CardHelp
                key={helpcategory.id}
                name={helpcategory.name}
                description={helpcategory.description}
                icon={helpcategory.icon}
              />
            ))
          ) : (
            <p>No hay categorías de ayuda disponibles.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default HelpCenterForm;
