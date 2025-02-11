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

  return (
    <div className="py-4 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Desktop Layout */}
        <div className="hidden md:grid grid-cols-4 gap-4">
          {/* Featured Product - Takes up full height on the left */}
          <Card className="col-span-2 row-span-2 border border-orange-500 overflow-hidden">
            <div className="relative w-full h-[400px] bg-white">
              <img
                src={productDiscounts[0]?.image || "/placeholder.svg"}
                alt={productDiscounts[0]?.name}
                className="w-full h-full object-contain"
              />
            </div>
            <div className="p-4">
              <h3 className="text-lg mb-2">
                {productDiscounts[0]?.name || "El producto"}
              </h3>
              <div className="flex flex-col gap-1">
                <p className="text-2xl font-bold text-orange-500">
                  $ {productDiscounts[0]?.price || 1260}
                </p>
                <p className="text-sm text-gray-600">
                  Desde 3 cuotas de $ {Math.round((productDiscounts[0]?.price || 1260) / 3)}
                </p>
              </div>
              <Button className="w-full mt-4 bg-orange-500 hover:bg-orange-600">
                Comprar
              </Button>
            </div>
          </Card>

          {/* Smaller Product Cards on the right */}
          {productDiscounts.slice(1, 5).map((product) => (
            <Card
              key={product.id}
              className="border border-orange-500 overflow-hidden"
            >
              <div className="relative w-full h-[160px] bg-white">
                <img
                  src={product.image || "/placeholder.svg"}
                  alt={product.name}
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="p-3">
                <h3 className="text-sm mb-2">{product.name}</h3>
                <p className="text-lg font-bold text-orange-500">
                  $ {product.price}
                </p>
                <Button className="w-full mt-2 bg-orange-500 hover:bg-orange-600">
                  Comprar
                </Button>
              </div>
            </Card>
          ))}
        </div>

        {/* Mobile Layout */}
        <div className="grid md:hidden grid-cols-2 gap-4">
          {productDiscounts.slice(0, 4).map((product) => (
            <Card
              key={product.id}
              className="border border-orange-500 overflow-hidden"
            >
              <div className="relative w-full h-[160px] bg-white">
                <img
                  src={product.image || "/placeholder.svg"}
                  alt={product.name}
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="p-3">
                <h3 className="text-sm mb-2">{product.name}</h3>
                <p className="text-lg font-bold text-orange-500">
                  $ {product.price}
                </p>
                <Button className="w-full mt-2 bg-orange-500 hover:bg-orange-600">
                  Comprar
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
