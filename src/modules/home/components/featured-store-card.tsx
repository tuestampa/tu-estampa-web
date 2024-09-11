import { cn, slugify } from "@/modules/shared/lib";
import { Button } from "@/modules/shared/components/ui/button";
import { FeaturedStoreDto } from "../dtos/home.dtos";
import { Link } from "react-router-dom";

export interface FeaturedStoreAdProps {
  store: FeaturedStoreDto;
  className?: string;
}

const FeaturedStoreAd = ({ className, store }: FeaturedStoreAdProps) => {
  return (
    <div
      className={cn(
        "max-w-xs mx-auto bg-white shadow-lg rounded-lg overflow-hidden border",
        className
      )}
    >
      <div className="relative">
        <img className="w-full h-28 object-fill" src={store.banner} />
        <div className="absolute inset-0 bg-gradient-to-t from-black opacity-25"></div>
        <img
          className={cn(
            "absolute top-full left-1/2 transform -translate-x-1/2 -translate-y-1/2",
            "w-16 h-16",
            "rounded-sm bg-white p-1 shadow-md"
          )}
          src={store.logo}
          alt=""
        />
      </div>
      <div className="p-4 pt-12">
        <h3 className="text-lg text-black font-semibold text-center">
          {store.name}
        </h3>
        <div className="mt-4 text-center">
          <Link to={`/tiendas/${slugify(store.name)}/${store.id}`}>
            <Button size="sm">Ir a la Tienda</Button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default FeaturedStoreAd;
