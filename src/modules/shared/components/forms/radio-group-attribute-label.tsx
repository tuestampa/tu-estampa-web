import { Attribute } from "@/modules/products/dtos/product-dtos";
import { cn } from "../../lib";
import { Label } from "../ui/label";

interface RadioGrupAttributeLabelProps
  extends React.ComponentProps<typeof Label> {
  disabled?: boolean;
  type: Attribute["type"];
  option: Attribute["options"][number];
}

const RadioGroupAttributeLabel = ({
  className,
  type,
  option,
  disabled = false,
  ...props
}: RadioGrupAttributeLabelProps) => {
  return (
    <Label
      {...props}
      className={cn(
        `
        inline-flex items-center justify-center h-6 w-6
        rounded-md overflow-hidden
        peer-aria-checked:border-primary peer-aria-checked:ring-1 peer-aria-checked:ring-primary
        border border-gray-200 shadow-sm
        cursor-pointer
      `,
        {
          "h-8 w-auto px-3": type === "label",
          "border-dashed border-red-300 opacity-60 pointer-events-none":
            disabled,
        },
        className
      )}
      style={{ backgroundColor: option.value }}
    >
      {type === "label" && option.value}
    </Label>
  );
};

export default RadioGroupAttributeLabel;
