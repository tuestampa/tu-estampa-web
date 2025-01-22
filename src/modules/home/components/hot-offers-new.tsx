"use client";

import { Card } from "@/modules/shared/components/ui/card";
import { ProductDiscountDto } from "../dtos/home.dtos";
import { Button } from "@/modules/shared/components/ui/button";

interface HotOffersGridProps {
  productDiscounts: ProductDiscountDto[];
}

export default function HotOffersGrid({
  productDiscounts,
}: HotOffersGridProps) {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("es-CO", {
      style: "currency",
      currency: "COP",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price);
  };

  const calculateInstallment = (price: number) => {
    const installmentAmount = price / 3;
    return formatPrice(installmentAmount);
  };

  return (
    <div className="py-16 px-4">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold mb-8 flex items-center gap-2">
          OFERTAS PICANTES
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Featured Product - Takes up 2 columns on larger screens */}
          <Card className="md:col-span-2 lg:col-span-1 border-2 border-orange-500 p-6 flex flex-col justify-between">
            <div>
              <img
                src={productDiscounts[0]?.image || "/placeholder.svg"}
                alt={productDiscounts[0]?.name}
                className="w-full h-64 object-cover mb-4 rounded-lg"
              />
              <h3 className="text-2xl font-medium mb-2">
                {productDiscounts[0]?.name}
              </h3>
              <p className="text-3xl font-bold mb-2">
                {formatPrice(productDiscounts[0]?.price || 99999)}
              </p>
              <p className="text-gray-600">
                Hasta 3 cuotas sin interés de{" "}
                {calculateInstallment(productDiscounts[0]?.price || 99999)}
              </p>
            </div>
            <Button className="w-full mt-4 bg-orange-500 hover:bg-orange-600">
              Comprar
            </Button>
          </Card>

          {/* Other Products */}
          {productDiscounts.slice(1, 5).map((product) => (
            <Card
              key={product.id}
              className="border-2 border-orange-500 p-6 flex flex-col justify-between"
            >
              <div>
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-48 object-cover mb-4 rounded-lg"
                />
                <h3 className="text-xl font-medium mb-2">{product.name}</h3>
                <p className="text-2xl font-bold">
                  {formatPrice(product.price)}
                </p>
              </div>
              <Button className="w-full mt-4 bg-orange-500 hover:bg-orange-600">
                Comprar
              </Button>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
