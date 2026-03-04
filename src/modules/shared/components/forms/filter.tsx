import { ProductFilterOption } from "@/modules/products/dtos/product-dtos";
import { Filter as CriteriaFilter } from "@/modules/shared/util/criteria";
import { useState } from "react";
import { cn } from "../../lib";
import ShowMoreButton from "./show-more-button";

const MAX_OPTIONS = 15;

export interface FilterProps extends React.ComponentProps<"div"> {
  title: string;
  options: ProductFilterOption[];
  onOptionClick: (options: ProductFilterOption) => void;
  criteriaFilters?: CriteriaFilter[];
}

const Filter = ({
  title,
  options,
  onOptionClick,
  criteriaFilters = [],
  ...props
}: FilterProps) => {
  const [showAll, setShowAll] = useState(false);

  const visibleOptions =
    !showAll && options.length > MAX_OPTIONS
      ? options.slice(0, MAX_OPTIONS)
      : options;

  return (
    <div {...props}>
      <p className="font-semibold mb-3">{title}</p>
      <ul className="space-y-1.5">
        {visibleOptions.map((option) => (
          <li
            key={option.value}
            className={cn("text-sm text-gray-500", {
              "text-primary": criteriaFilters.some(
                (cf) => cf.field === option.field && cf.value === option.value,
              ),
            })}
            role="button"
            onClick={() => onOptionClick(option)}
          >
            {option.label}
          </li>
        ))}
      </ul>
      {options.length > MAX_OPTIONS && (
        <ShowMoreButton
          expanded={showAll}
          onToggle={() => setShowAll((prev) => !prev)}
        />
      )}
    </div>
  );
};

export default Filter;
