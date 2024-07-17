import ProductOrderViewTypePicker from "@/modules/products/components/ui/product-order-view-type-picker";
import SectionTitle from "../../components/ui/section-title";
import ProductCard from "@/modules/products/components/ui/product-card";
import generateArray from "@/modules/shared/util/generate-array";
import { useViewTypeReduce } from "@/modules/products/hooks/use-view-type-reducer";
import { products } from "@/modules/products/mock-data/products-mock";
import { cn } from "@/modules/shared/lib";

const Favorites = () => {
  const { viewAsGrid, viewAsList, isGrid, isList } = useViewTypeReduce();
  return (
    <div>
      <SectionTitle>Mis productos favoritos</SectionTitle>
      <ProductOrderViewTypePicker
        onGridView={viewAsGrid}
        onListView={viewAsList}
        isGrid={isGrid}
        isList={isList}
      />
      <div className="space-y-5">
        <div
          className={cn("grid gap-4", {
            "grid-cols-3": isGrid,
            "grid-cols-1": isList,
          })}
        >
          {products.map((product) => (
            <ProductCard
              key={product.id}
              horizontal={isList}
              product={product}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Favorites;
