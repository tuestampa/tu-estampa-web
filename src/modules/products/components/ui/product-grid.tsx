import { ProductFiltersProps } from "./product-filters";

interface ProductGridProps {
  products: ProductFiltersProps[];
}

export function ProductGrid({ products }: ProductGridProps) {
  return (
    <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-4">
      {products.map((product) => (
        <div key={product.id} className="group relative flex flex-col">
          <div className="aspect-h-1 aspect-w-1 overflow-hidden rounded-lg bg-muted">
            <img
              src={product.imageUrl}
              alt={product.name}
              className="h-full w-full object-cover object-center transition-opacity group-hover:opacity-75"
            />
          </div>
          <div className="mt-4 flex flex-col flex-1">
            <h3 className="text-sm text-foreground/80">{product.name}</h3>
            <p className="mt-2 text-lg font-medium">
              {formatCurrency(product.price)}
            </p>
            <p className="mt-1 text-sm text-foreground/60">
              Hasta {product.installments} cuotas sin interés
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
