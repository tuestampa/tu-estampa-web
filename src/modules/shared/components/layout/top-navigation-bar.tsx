import { Link, NavLink } from "react-router-dom";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/modules/shared/components/ui/dropdown-menu";
import { cn, slugify } from "../../lib";
import { ChevronDownIcon } from "@radix-ui/react-icons";
import { useCategoriesQuery } from "@/modules/categories/queries/category-queries";
import QueryMatcher, { ErrorFallback } from "../data-display/query-matcher";
import generateArray from "../../util/generate-array";
import { Skeleton } from "../ui/skeleton";
import { makeEncodedStrictCriteria } from "@/modules/shared/util/criteria";

const navLinks = [
  { uri: "/ofertas", text: "Ofertas", hideOnPhone: false },
  { uri: "/ideas-de-diseno", text: "Ideas de diseño", hideOnPhone: true },
  { uri: "/comprar", text: "Comprar", hideOnPhone: false },
  { uri: "/ayuda", text: "Ayuda", hideOnPhone: false },
];

const LoadingCategoriesFallback = () => {
  return generateArray(5).map((n) => (
    <Skeleton key={n} className="h-8 mb-1 last-of-type:mb-0" />
  ));
};

const TopNavigationBar = () => {
  const categoriesQueryResult = useCategoriesQuery({
    criteria: { filters: [{ field: "isActive", operator: "=", value: true }] },
  });

  return (
    <div
      className={[
        "flex flex-wrap items-center justify-center flex-shrink-0",
        "space-x-4 sm:space-x-8 md:space-x-12 lg:space-x-16 py-4 sm:py-6 md:py-8",
      ].join(" ")}
    >
      <DropdownMenu modal={false}>
        <DropdownMenuTrigger asChild>
          <button
            type="button"
            className="inline-flex items-center space-x-1 text-sm sm:text-base"
          >
            <span>Categorías</span> <ChevronDownIcon className="w-4" />
          </button>
        </DropdownMenuTrigger>
        <DropdownMenuContent
          align="start"
          className="w-36 sm:w-40 md:w-48 max-h-[80vh] overflow-y-auto overflow-x-hidden"
        >
          <DropdownMenuItem asChild>
            <Link to={"/comprar"} className="w-full">
              Ver todo
            </Link>
          </DropdownMenuItem>
          <QueryMatcher
            queryResult={categoriesQueryResult}
            loadingFallback={<LoadingCategoriesFallback />}
            errorFallback={({ refetch }) => (
              <ErrorFallback refetch={refetch} hideText className="h-40" />
            )}
          >
            {({ results: categories }) =>
              categories.map((category) => (
                <DropdownMenuItem key={category.id} asChild>
                  <Link
                    to={`/comprar/${slugify(
                      category.name
                    )}?criteria=${makeEncodedStrictCriteria({
                      filters: [
                        {
                          field: "category.id",
                          operator: "=",
                          value: category.id,
                        },
                      ],
                    })}`}
                    state={{ categoryName: category.name }}
                    className="w-full"
                  >
                    {category.name}
                  </Link>
                </DropdownMenuItem>
              ))
            }
          </QueryMatcher>
        </DropdownMenuContent>
      </DropdownMenu>
      {navLinks.map((link) => (
        <NavLink
          key={link.text}
          to={link.uri}
          className={({ isActive }) =>
            cn(
              "text-sm sm:text-base",
              isActive && "text-primary",
              link.hideOnPhone && "hidden"
            )
          }
        >
          {link.text}
        </NavLink>
      ))}
    </div>
  );
};

export default TopNavigationBar;
