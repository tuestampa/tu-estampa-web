//import { Button } from "@/modules/shared/components/ui/button";
//import CustomCard from "../components/CustomCard";
//import CustomCategorites from "../components/CustomCategorites";
import CategorySlider from "../components/category-slider";
import BannerAdSlider from "../components/banner-ad-slider";
//import FeaturedStoresSlider from "../components/featured-stores-slider";
import { useHomeDataQuery } from "../queries/home-queries";
import QueryMatcher from "@/modules/shared/components/data-display/query-matcher";
//import { Link } from "react-router-dom";
//import CombinedSteps from "../components/steeps";
import HotOffersSlider from "../components/hot-offers-slider";
import Category from "../components/Categories";
import CategoryList from "../components/ListCategories";
import HotOffersGrid from "../components/hot-offers-new";

const Home = () => {
  // TODO: show loading skeleton
  const [homeDataResult] = useHomeDataQuery();

  return (
    <QueryMatcher queryResult={homeDataResult}>
      {({ bannerAds, categories, featuredStores, productDiscounts }) => (
        <>
          {/* Slider Principal*/}
          <BannerAdSlider bannerAds={bannerAds} />
          {/* Instrucciones
          <div className="container py-12 pt-16">
            <h2 className="text-2xl font-semibold text-center mb-14">
              ¿Cómo conseguir tus propios productos personalizados?
            </h2>
            <CombinedSteps />
          </div> */}
          {/* Slider Categorias*/}
          <CategorySlider categories={categories} />
          {/* Banner y Categorias*/}

          <div className="lg:bg-banner-and-categories">
            {/* <div className="container hidden lg:flex flex-col lg:flex-row">
              <CustomCard
                title="Convierte tus ideas en productos premium y comienza a vender en minutos."
                parraph="Personaliza más de 300 productos."
                text="Tus clientes sólo tienen que hacer sus pedidos en nuestra tienda. Nosotros procesamos y enviamos los productos bajo tu marca."
              />
              <CustomCategorites />
            </div> */}

            {/* <div className="container lg:hidden bg-primary">
              <CustomCard
                title="Convierte tus ideas en productos premium y comienza a vender en minutos."
                parraph="Personaliza más de 300 productos."
                text="Tus clientes sólo tienen que hacer sus pedidos en nuestra tienda. Nosotros procesamos y enviamos los productos bajo tu marca."
              />
            </div>
            <div className="container lg:hidden">
              <CustomCategorites />
            </div> */}
          </div>
          {/* Mas Vendidos*/}
          <div className="py-16">
            <div className="container">
              <div className="flex justify-between mb-8">
                <p className="font-bold text-2xl text-gray-900">Más vendidós</p>
              </div>

              <HotOffersSlider productDiscounts={productDiscounts} />
            </div>
          </div>
          {/* Mas Vistos Recientemente*/}
          <div className="py-16">
            <div className="container">
              <div className="flex justify-between mb-8">
                <p className="font-bold text-2xl text-gray-900">
                  Vistos Recientemente
                </p>
              </div>

              <HotOffersSlider productDiscounts={productDiscounts} />
            </div>
          </div>

          {/* Categorias */}
          <Category categories={categories} />

          {/* SubCategorias */}
          <CategoryList />

          {/* Ofertas Picantes */}
          <p className="font-bold text-2xl text-gray-900 ml-12">
            Ofertas Picantes
          </p>
          <HotOffersGrid productDiscounts={productDiscounts} />
          {/* Tiendas Destacadas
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
          </div> */}
        </>
      )}
    </QueryMatcher>
  );
};

export default Home;
