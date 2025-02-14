import { Card } from "@/modules/shared/components/ui/card";
import { ProductDiscountDto } from "../dtos/home.dtos";
import { Button } from "@/modules/shared/components/ui/button";
import { formatMoney } from "@/modules/shared/lib";
import { Link } from "react-router-dom";

interface HotOffersGridProps {
  productDiscounts: ProductDiscountDto[];
}

export default function HotOffersGrid({
  productDiscounts,
}: HotOffersGridProps) {
  const firstDiscount = productDiscounts[0];

  return (
    <div className="container">
      <div className="bg-orange-500 p-4 rounded-lg">
        {/* Desktop Layout */}
        <div className="hidden md:grid grid-cols-4 gap-4">
          {/* Featured Product - Takes up full height on the left */}
          <Card className="col-span-2 row-span-2 flex flex-col border border-orange-500 p-3">
            <img
              src={firstDiscount.image || "/placeholder.svg"}
              alt={firstDiscount.name}
              className="w-full flex-grow object-contain"
            />
            <h3 className="text-lg mb-2">
              {firstDiscount.name || "El producto"}
            </h3>
            <div className="flex flex-col gap-1">
              <p className="text-2xl font-bold text-orange-500">
                {formatMoney(firstDiscount.discountPrice)}
              </p>
            </div>
            <Link to={`/producto/${firstDiscount.id}`}>
              <Button className="mt-4 bg-orange-500 hover:bg-orange-600 px-10">
                Comprar
              </Button>
            </Link>
          </Card>

          {/* Smaller Product Cards on the right */}
          {productDiscounts.slice(1, 5).map((product) => (
            <Card key={product.id} className="p-3">
              <img
                src={product.image || "/placeholder.svg"}
                alt={product.name}
                className="w-full aspect-square object-contain"
              />
              <h3 className="text-sm mb-2">{product.name}</h3>
              <p className="text-lg font-bold text-orange-500">
                {formatMoney(product.discountPrice)}
              </p>
              <Link to={`/producto/${product.id}`}>
                <Button className="px-10 mt-2 bg-orange-500 hover:bg-orange-600">
                  Comprar
                </Button>
              </Link>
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
