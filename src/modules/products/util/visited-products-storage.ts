import { ProductDetail } from "@/modules/products/dtos/product-dtos";

const STORAGE_KEY = "tu-estampa-web-visited-products@1.0.0";

export function getVisitedProducts(): ProductDetail[] {
  const productsString = localStorage.getItem(STORAGE_KEY);

  if (productsString === null) {
    return [];
  }

  return JSON.parse(productsString);
}

export function storeVisitedProduct(product: ProductDetail) {
  const products = getVisitedProducts();

  const foundProductIndex = products.findIndex(
    (_product) => _product.id == product.id
  );

  if (foundProductIndex >= 0) {
    products.splice(foundProductIndex, 1);
  }

  const newProducts = [product, ...products].slice(0, 10);

  localStorage.setItem(STORAGE_KEY, JSON.stringify(newProducts));
}
