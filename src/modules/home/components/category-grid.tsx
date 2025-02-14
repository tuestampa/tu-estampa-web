import { slugify } from "@/modules/shared/lib";
import { CategoryDto } from "../dtos/home.dtos";
import { Link } from "react-router-dom";
import { useMediaQuery } from "@/modules/shared/hooks/use-media-query";

export interface CategoryGridProps {
  categories: CategoryDto[];
}

const CategoryGrid = ({ categories }: CategoryGridProps) => {
  const matchesMin768 = useMediaQuery("(min-width: 768px)");

  const topRowCategories = categories.slice(0, 2);
  const bottomRowCategories = categories.slice(2, matchesMin768 ? 5 : 4);

  return (
    <div className="container mx-auto py-2 mt-6 flex flex-col items-center">
      <div className="grid md:grid-cols-2 gap-3">
        {topRowCategories.map((category) => (
          <Link
            key={category.id}
            to={`/comprar/${slugify(category.name)}/${category.id}`}
            className="block"
          >
            <div
              className={
                "rounded-lg overflow-hidden aspect-[16/9] relative p-2 md:p-3 bg-orange-500"
              }
            >
              <img
                src={category.image}
                alt={`Categoría: ${category.name}`}
                className="w-full h-full rounded-lg"
              />
            </div>
          </Link>
        ))}
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-3 w-full mt-3">
        {bottomRowCategories.map((category) => (
          <Link
            key={category.id}
            to={`/comprar/${slugify(category.name)}/${category.id}`}
            className="block"
          >
            <div className="rounded-lg overflow-hidden aspect-spare relative p-2 md:p-3 bg-primary">
              <img
                src={category.image}
                alt={`Categoría: ${category.name}`}
                className="w-full h-full rounded-lg object-cover"
              />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default CategoryGrid;
