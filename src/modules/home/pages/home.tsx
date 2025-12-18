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
      {({
        bannerAds,
        categories,
        productDiscounts,
        mostSoldProducts,
        weeklyOffers,
        combos,
      }) => (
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
                  "https://admin-api.tuestampa.com/categories-ads/46a44985-1f7e-42fb-a76c-21ae0d0a6a15.webp",
              },
              {
                id: "98ceea20-d05a-4ad0-9cb8-ca8ad097ff3d",
                name: "Paraguas",
                image:
                  "https://admin-api.tuestampa.com/categories-ads/0c59ab12-1c2b-4246-9163-df22966ad31c.webp",
              },
              {
                id: "439213ab-41a2-4f8d-83f5-2e69b8ecfdbe",
                name: "Bolsas",
                image:
                  "https://admin-api.tuestampa.com/categories-ads/0dc0ad79-0c31-4828-96e9-8af2ff148dff.webp",
              },
            ]}
          />
          <div className="mb-6" />
          {/* SubCategorias */}
          <CategoryList />

          {/* Best sellers */}
          <div className="container my-4 md:mt-8">
            <p className="font-bold text-2xl text-gray-900">Best sellers 🔥</p>
          </div>
          <HotOffersGrid productDiscounts={productDiscounts} />

          {/* Ofertas de la semana */}
          {weeklyOffers.length > 0 && (
            <div className="my-4 md:mt-8">
              <div className="container">
                <div className="flex justify-between">
                  <p className="font-bold text-2xl text-gray-900">
                    Ofertas de la semana
                  </p>
                </div>

                <ProductsSlider
                  products={weeklyOffers.map((product) => ({
                    id: product.productId,
                    name: product.name,
                    image: product.image,
                    price: product.price,
                    discountPrice: product.discountPrice ?? undefined,
                  }))}
                />
              </div>
            </div>
          )}

          {/* Combos y kits */}
          {combos.length > 0 && (
            <div className="my-4 md:mt-8">
              <div className="container">
                <div className="flex justify-between">
                  <p className="font-bold text-2xl text-gray-900">
                    Combos / Kits para tu empresa
                  </p>
                </div>

                <ProductsSlider
                  products={combos.map((product) => ({
                    id: product.productId,
                    name: product.name,
                    image: product.image,
                    price: product.price,
                    discountPrice: product.discountPrice ?? undefined,
                  }))}
                />
              </div>
            </div>
          )}
        </>
      )}
    </QueryMatcher>
  );
};

export default Home;
