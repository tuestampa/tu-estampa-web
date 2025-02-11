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
    <div className="py-4 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 md:grid-cols-2 gap-4 bg-orange-500 p-4">
          {/* Featured Product - Takes up full height on the left */}
          <Card className="border border-orange-500 p-4 flex flex-col justify-between lg:row-span-2">
            <div>
              <img
                src={productDiscounts[0]?.image || "/placeholder.svg"}
                alt={productDiscounts[0]?.name}
                className="w-full h-64 object-cover mb-2 rounded-lg"
              />
              <h3 className="text-base font-medium mb-1">
                {productDiscounts[0]?.name}
              </h3>
              <p className="text-xl font-bold">
                {formatPrice(productDiscounts[0]?.price || 99999)}
              </p>
            </div>
            <Button className="w-full mt-2 bg-orange-500 hover:bg-orange-600">
              Comprar
            </Button>
          </Card>

          {/* Smaller Product Cards on the right */}
          <div className="lg:col-span-2 grid grid-cols-2 gap-4">
            {productDiscounts.slice(1, 5).map((product) => (
              <Card
                key={product.id}
                className="border border-orange-500 p-4 flex flex-col justify-between"
              >
                <div>
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-36 object-cover mb-2 rounded-lg"
                  />
                  <h3 className="text-sm font-medium mb-1">{product.name}</h3>
                  <p className="text-lg font-bold">
                    {formatPrice(product.price)}
                  </p>
                </div>
                <Button className="w-full mt-2 bg-orange-500 hover:bg-orange-600">
                  Comprar
                </Button>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
