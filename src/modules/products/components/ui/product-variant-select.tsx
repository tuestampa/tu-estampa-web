import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/modules/shared/components/ui/select";
import { Attribute, Variant } from "@/modules/products/dtos/product-dtos";
import { cn } from "@/modules/shared/lib";

interface AttributeCombinationItem {
  id: string;
  attributeId: string;
  value: string;
  name: string;
}

type AttributeWithoutOptions = Omit<Attribute, "options">;

interface VariantAttributesDisplayProps {
  attributesCombination: AttributeCombinationItem[];
  attributes: AttributeWithoutOptions[];
  stock: number;
  className?: string;
}

const VariantAttributesDisplay = ({
  attributesCombination,
  attributes,
  stock,
  className,
}: VariantAttributesDisplayProps) => {
  return (
    <div className={cn("flex items-center justify-between w-full", className)}>
      <span className="flex items-center gap-1.5">
        {attributesCombination.map((attrOption, idx) => {
          const attribute = attributes.find(
            (attr) => attr.id === attrOption.attributeId,
          );
          const isColor = attribute?.type === "color";

          return (
            <span key={attrOption.id} className="flex items-center gap-1">
              {isColor ? (
                <>
                  <span
                    className="size-4 rounded-full border border-gray-300 shrink-0"
                    style={{
                      backgroundColor: attrOption.value,
                    }}
                  />
                  <span>{attrOption.name}</span>
                </>
              ) : (
                <span>{attrOption.value}</span>
              )}
              {idx < attributesCombination.length - 1 && (
                <span className="text-muted-foreground">/</span>
              )}
            </span>
          );
        })}
      </span>
      <span className="bg-muted rounded-sm px-2 py-1 text-xs">{stock} un.</span>
    </div>
  );
};

interface SelectedVariant {
  index: number;
  stock: number;
  attributesCombination: {
    id: string;
    attributeId: string;
    value: string;
    name: string;
    attributeType: "label" | "color";
    attributeName: string;
  }[];
}

interface ProductVariantSelectProps {
  variants: Variant[];
  attributes: AttributeWithoutOptions[];
  selectedVariant: SelectedVariant | null;
  onVariantChange: (variantIndex: number, variant: Variant) => void;
  className?: string;
}

const ProductVariantSelect = ({
  variants,
  attributes,
  selectedVariant,
  onVariantChange,
  className,
}: ProductVariantSelectProps) => {
  return (
    <Select
      value={selectedVariant?.index?.toString() ?? ""}
      onValueChange={(value) => {
        const variantIndex = parseInt(value, 10);
        const variant = variants[variantIndex];
        onVariantChange(variantIndex, variant);
      }}
    >
      <SelectTrigger className={className}>
        {selectedVariant?.attributesCombination ? (
          <VariantAttributesDisplay
            attributesCombination={selectedVariant.attributesCombination}
            attributes={attributes}
            stock={selectedVariant.stock}
          />
        ) : (
          <SelectValue placeholder="Elegir Variante" />
        )}
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          {variants.map((variant, index) => (
            <SelectItem
              key={index}
              value={index.toString()}
              className="w-full [&>span:last-child]:flex-1"
            >
              <VariantAttributesDisplay
                attributesCombination={variant.attributesCombination}
                attributes={attributes}
                stock={variant.stock}
              />
            </SelectItem>
          ))}
        </SelectGroup>
      </SelectContent>
    </Select>
  );
};

export default ProductVariantSelect;
