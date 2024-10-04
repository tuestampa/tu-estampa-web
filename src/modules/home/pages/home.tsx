import { Button } from "@/modules/shared/components/ui/button";
import CustomCard from "../components/CustomCard";
import CustomCategorites from "../components/CustomCategorites";
import CategorySlider from "../components/category-slider";
import BannerAdSlider from "../components/banner-ad-slider";
import FeaturedStoresSlider from "../components/featured-stores-slider";
import { stepsData } from "../data/steepsdata";
import StepFlow from "../components/StepFlow";
import { useHomeDataQuery } from "../queries/home-queries";
import QueryMatcher from "@/modules/shared/components/data-display/query-matcher";
import ProductCard from "@/modules/products/components/ui/product-card-v2";
import { Link } from "react-router-dom";
import ImageSteps from "@/modules/design-ideas/components/image-steps";

const Home = () => {
  // TODO: show loading skeleton
  const [homeDataResult] = useHomeDataQuery();

  return (
    <QueryMatcher queryResult={homeDataResult}>
      {({ bannerAds, categories, featuredStores, productDiscounts }) => (
        <>
          {/* Slider Principal*/}
          <BannerAdSlider bannerAds={bannerAds} />

          {/* Instrucciones*/}
          <div className="container py-12 pt-16">
            <h2 className="text-2xl font-semibold text-center mb-14">
              ¿Cómo conseguir tus propios productos personalizados?
            </h2>
            <ImageSteps />
            <StepFlow steps={stepsData} />
          </div>

          {/* Slider Categorias*/}
          <CategorySlider categories={categories} />

          {/* Banner y Categorias*/}
          <div className="lg:bg-banner-and-categories">
            <div className="container hidden lg:flex flex-col lg:flex-row">
              <CustomCard
                title="Convierte tus ideas en productos premium y comienza a vender en minutos."
                parraph="Personaliza más de 300 productos."
                text="Tus clientes sólo tienen que hacer sus pedidos en nuestra tienda. Nosotros procesamos y enviamos los productos bajo tu marca."
              />
              <CustomCategorites />
            </div>

            <div className="container lg:hidden bg-primary">
              <CustomCard
                title="Convierte tus ideas en productos premium y comienza a vender en minutos."
                parraph="Personaliza más de 300 productos."
                text="Tus clientes sólo tienen que hacer sus pedidos en nuestra tienda. Nosotros procesamos y enviamos los productos bajo tu marca."
              />
            </div>
            <div className="container lg:hidden">
              <CustomCategorites />
            </div>
          </div>

          {/* Tiendas Destacadas */}
          <div className="container mt-8">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center">
              <div>
                <h1 className="font-bold text-2xl">Tiendas Destacadas</h1>
                <p className="text-xl">
                  Explora más de 25.000 productos entre todas las categorías
                </p>
              </div>
              <div className="mt-4 md:mt-0">
                <Link to="/tiendas">
                  <Button type="button">Ver Todos</Button>
                </Link>
              </div>
            </div>
          </div>

          <div className="container mt-6">
            <FeaturedStoresSlider stores={featuredStores} />
          </div>

          {/* Ofertas Picantes*/}
          <div className="bg-main py-16">
            <div className="container bg-cover bg-center bg-no-repeat">
              <div className="flex justify-between mb-8">
                <p className="font-bold text-2xl text-white">
                  Ofertas Picantes
                </p>
                <Button className="bg-white text-black">Ver Todas</Button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {productDiscounts.map((product) => (
                  <ProductCard key={product.id} to={`/producto/${product.id}`}>
                    <ProductCard.Image
                      image={product.image}
                      alt={product.name}
                    />
                    <ProductCard.Content>
                      <ProductCard.Name>{product.name}</ProductCard.Name>
                      <ProductCard.Price
                        price={product.price}
                        discountPrice={product.discountPrice}
                      />
                    </ProductCard.Content>
                  </ProductCard>
                ))}
              </div>
            </div>
          </div>
        </>
      )}
    </QueryMatcher>
  );
};

export default Home;
