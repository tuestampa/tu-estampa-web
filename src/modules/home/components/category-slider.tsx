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
    <div className="container mx-auto p-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        {featuredCategories.map((category) => (
          <Link
            key={category.id}
            to={`/comprar/${slugify(category.name)}/${category.id}`}
            className="block"
          >
            <div className="bg-main rounded-lg p-8 aspect-[16/9] flex items-center justify-center text-white hover:bg-purple-700 transition-colors">
              {category.image ? (
                <img
                  src={category.image}
                  alt={`Categoría: ${category.name}`}
                  className="w-full h-full object-cover rounded-lg"
                />
              ) : (
                <span className="text-center text-xl">
                  Imagen de categoria/oferta destacados
                </span>
              )}
            </div>
          </Link>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {regularCategories.map((category) => (
          <Link
            key={category.id}
            to={`/comprar/${slugify(category.name)}/${category.id}`}
            className="block"
          >
            <div className="bg-orange-500 rounded-lg p-6 aspect-[16/9] flex items-center justify-center text-white hover:bg-orange-600 transition-colors">
              {category.image ? (
                <img
                  src={category.image}
                  alt={`Categoría: ${category.name}`}
                  className="w-full h-full object-cover rounded-lg"
                />
              ) : (
                <span className="text-center text-lg">
                  Imagen de categoria/oferta destacados
                </span>
              )}
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default CategoryGrid;
