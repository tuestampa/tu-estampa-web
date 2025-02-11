import { slugify } from "@/modules/shared/lib";
import { CategoryDto } from "../dtos/home.dtos";
import { Link } from "react-router-dom";

export interface CategoryGridProps {
  categories: CategoryDto[];
}

const CategoryGrid = ({ categories }: CategoryGridProps) => {
  if (!categories || categories.length === 0) {
    return <div>No categories available.</div>;
  }

  const featuredCategories = categories.slice(0, 2);
  const regularCategories = categories.slice(2, 5);

  return (
    <div className="container mx-auto px-4 py-2 mt-6 flex flex-col items-center">
      <div className="grid grid-cols-2 md:grid-cols-2 gap-3 mb-3 w-full max-w-6xl bg-orange-500 p-4">
        {featuredCategories.map((category) => (
          <Link
            key={category.id}
            to={`/comprar/${slugify(category.name)}/${category.id}`}
            className="block"
          >
            <div className="rounded-lg overflow-hidden aspect-[16/9] relative border-2 border-orange-500">
              {category.image ? (
                <>
                  <img
                    src={category.image}
                    alt={`Categoría: ${category.name}`}
                    className="w-full h-full object-cover absolute inset-0"
                  />
                  <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center">
                    <h3 className="text-white text-xl font-semibold px-4 text-center">
                      {category.name}
                    </h3>
                  </div>
                </>
              ) : (
                <div className="w-full h-full bg-main flex items-center justify-center">
                  <span className="text-center text-lg font-light text-white">
                    Imagen de categoria/oferta destacados
                  </span>
                </div>
              )}
            </div>
          </Link>
        ))}
      </div>

      <div className="grid grid-cols-3 md:grid-cols-3 gap-3 w-full max-w-6xl bg-main p-4">
        {regularCategories.map((category) => (
          <Link
            key={category.id}
            to={`/comprar/${slugify(category.name)}/${category.id}`}
            className="block"
          >
            <div className="rounded-lg overflow-hidden aspect-[16/9] relative ">
              {category.image ? (
                <>
                  <img
                    src={category.image}
                    alt={`Categoría: ${category.name}`}
                    className="w-full h-full object-cover absolute inset-0"
                  />
                  <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center">
                    <h3 className="text-white text-base md:text-xl font-bold px-4 text-center">
                      {category.name}
                    </h3>
                  </div>
                </>
              ) : (
                <div className="w-full h-full bg-orange-500 flex items-center justify-center">
                  <span className="text-center text-base font-light text-white">
                    Imagen de categoria/oferta destacados
                  </span>
                </div>
              )}
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default CategoryGrid;
