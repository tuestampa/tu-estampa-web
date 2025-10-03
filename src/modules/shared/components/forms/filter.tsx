import { ProductFilterOption } from "@/modules/products/dtos/product-dtos";
import { Filter as CriteriaFilter } from "@/modules/shared/util/criteria";
import { cn } from "../../lib";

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
  return (
    <div {...props}>
      <p className="font-semibold mb-3">{title}</p>
      <ul className="space-y-1.5">
        {options.map((option) => (
          <li
            key={option.value}
            className={cn("text-sm text-gray-500", {
              "text-primary": criteriaFilters.some(
                (cf) => cf.field === option.field && cf.value === option.value
              ),
            })}
            role="button"
            onClick={() => onOptionClick(option)}
          >
            {option.label}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Filter;
