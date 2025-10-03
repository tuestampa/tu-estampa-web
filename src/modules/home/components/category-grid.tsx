import { slugify } from "@/modules/shared/lib";
import { CategoryDto } from "../dtos/home.dtos";
import { Link } from "react-router-dom";
import { useMediaQuery } from "@/modules/shared/hooks/use-media-query";
import { makeEncodedStrictCriteria } from "@/modules/shared/util/criteria";

export interface CategoryGridProps {
  categories: CategoryDto[];
}

const CategoryGrid = ({ categories }: CategoryGridProps) => {
  const matchesMin768 = useMediaQuery("(min-width: 768px)");

  const topRowCategories = categories.slice(0, 2);
  const bottomRowCategories = categories.slice(2, matchesMin768 ? 5 : 4);

  return (
    <div className="container py-2 mt-6">
      <div className="grid md:grid-cols-2 gap-3">
        {topRowCategories.map((category) => (
          <Link
            key={category.id}
            to={`/comprar/${slugify(
              category.name
            )}?criteria=${makeEncodedStrictCriteria({
              filters: [
                { field: "category.id", operator: "=", value: category.id },
              ],
            })}`}
            state={{ categoryName: category.name }}
            className="block"
          >
            <div className={"rounded-lg aspect-[16/9] relative shadow"}>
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
            to={`/comprar/${slugify(
              category.name
            )}?criteria=${makeEncodedStrictCriteria({
              filters: [
                { field: "category.id", operator: "=", value: category.id },
              ],
            })}`}
            state={{ categoryName: category.name }}
            className="block"
          >
            <div className="rounded-lg aspect-spare relative">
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
