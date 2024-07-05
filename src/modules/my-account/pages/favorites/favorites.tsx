import ProductOrderViewTypePicker from "@/modules/products/components/ui/product-order-view-type-picker";
import SectionTitle from "../../components/ui/section-title";
import ProductCard from "@/modules/products/components/ui/product-card";
import generateArray from "@/modules/shared/util/generate-array";
import { useViewTypeReduce } from "@/modules/products/hooks/use-view-type-reducer";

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
        {isGrid && (
          <div className="grid grid-cols-3 gap-4">
            {generateArray(9).map((n) => (
              <ProductCard key={n} />
            ))}
          </div>
        )}
        {isList && (
          <div className="grid grid-cols-1 gap-4">
            {generateArray(9).map((n) => (
              <ProductCard key={n} horizontal />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Favorites;
