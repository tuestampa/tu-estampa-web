import CategoryGrid from "../components/category-grid";
import BannerAdSlider from "../components/banner-ad-slider";
import { useHomeDataQuery } from "../queries/home-queries";
import QueryMatcher from "@/modules/shared/components/data-display/query-matcher";
import Category from "../components/Categories";
import CategoryList from "../components/ListCategories";
import HotOffersGrid from "../components/hot-offers-new";
import { getVisitedProducts } from "@/modules/products/util/visited-products-storage";
import ProductsSlider from "@/modules/products/components/products-slider";
import { Skeleton } from "@/modules/shared/components/ui/skeleton";

const LoadingFallback = () => (
  <div>
    <Skeleton className="h-[200px] sm:h-[300px] md:h-[450px]" />

    <div className="container grid md:grid-cols-2 gap-3 mt-3">
      <Skeleton className="aspect-[16/9]" />
      <Skeleton className="aspect-[16/9]" />
    </div>
  </div>
);

const Home = () => {
  const [homeDataResult] = useHomeDataQuery();
  const visitedProducts = getVisitedProducts();

  return (
    <QueryMatcher
      queryResult={homeDataResult}
      loadingFallback={<LoadingFallback />}
    >
      {({ bannerAds, categories, productDiscounts, mostSoldProducts }) => (
        <>
          {/* Slider Principal*/}
          <BannerAdSlider bannerAds={bannerAds} />

          {/* Slider Categorias*/}
          <CategoryGrid categories={categories} />

          {/* Mas Vendidos*/}
          <div className="my-4 md:mt-8">
            <div className="container">
              <div className="flex justify-between">
                <p className="font-bold text-2xl text-gray-900">Más vendidos</p>
              </div>

              <ProductsSlider
                products={mostSoldProducts.map((product) => ({
                  id: product.id,
                  name: product.name,
                  image: product.image,
                  price: product.price,
                  discountPrice:
                    product.discountPrice > 0
                      ? product.discountPrice
                      : undefined,
                }))}
              />
            </div>
          </div>

          {/* Mas Vistos Recientemente*/}
          {visitedProducts.length > 0 && (
            <div className="my-4 md:mt-8">
              <div className="container">
                <div className="flex justify-between">
                  <p className="font-bold text-2xl text-gray-900">
                    Vistos Recientemente
                  </p>
                </div>

                <ProductsSlider
                  products={visitedProducts.map((product) => ({
                    id: product.id,
                    name: product.name,
                    image: product.images.at(0)!,
                    price: product.basePrice.price,
                  }))}
                />
              </div>
            </div>
          )}

          <div className="mt-8" />

          {/* Categorias */}
          <Category
            categories={[
              {
                id: "1e3776c4-fa0b-415a-bb63-3496b5de463b",
                name: "Mochilas",
                image:
                  "https://admin-api.tuestampa.com/categories-ads/b35383ff-fb45-4737-87a8-174e765ed6df.webp",
              },
              {
                id: "98ceea20-d05a-4ad0-9cb8-ca8ad097ff3d",
                name: "Paraguas",
                image:
                  "https://admin-api.tuestampa.com/categories-ads/bef40a06-ef8c-4da4-a30c-29c8e267262a.webp",
              },
              {
                id: "439213ab-41a2-4f8d-83f5-2e69b8ecfdbe",
                name: "Bolsas",
                image:
                  "https://admin-api.tuestampa.com/categories-ads/317c2faf-d33c-4d24-951a-ca1bffe08df0.webp",
              },
            ]}
          />
          <div className="mb-6" />
          {/* SubCategorias */}
          <CategoryList />

          {/* Ofertas Picantes */}
          <div className="container my-4 md:mt-8">
            <p className="font-bold text-2xl text-gray-900">
              Ofertas Picantes 🔥
            </p>
          </div>
          <HotOffersGrid productDiscounts={productDiscounts} />
        </>
      )}
    </QueryMatcher>
  );
};

export default Home;
