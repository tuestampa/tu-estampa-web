import { ProductFilterOption } from "@/modules/products/dtos/product-dtos";

export interface FilterProps extends React.ComponentProps<"div"> {
  title: string;
  options: ProductFilterOption[];
  onOptionClick: (options: ProductFilterOption) => void;
}

const Filter = ({ title, options, onOptionClick, ...props }: FilterProps) => {
  return (
    <div {...props}>
      <p className="font-semibold mb-3">{title}</p>
      <ul className="space-y-1.5">
        {options.map((option) => (
          <li
            key={option.label}
            className="text-sm text-gray-500"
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
