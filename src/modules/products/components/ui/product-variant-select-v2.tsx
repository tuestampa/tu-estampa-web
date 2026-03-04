import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/modules/shared/components/ui/select";
import { cn } from "@/modules/shared/lib";
import { ProductVariant } from "@/modules/listings/entities/product-variant";
import { sortAttributeOptions } from "@/modules/products/util/sort-attribute-options";

interface AttributeOption {
  id: string;
  name: string;
  value: string;
  attributeType: "label" | "color";
  attributeName: string;
}

interface VariantAttributesDisplayProps {
  attributeOptions: AttributeOption[];
  stock: number;
  className?: string;
}

const VariantAttributesDisplay = ({
  attributeOptions,
  stock,
  className,
}: VariantAttributesDisplayProps) => {
  return (
    <div className={cn("flex items-center justify-between w-full", className)}>
      <span className="flex items-center gap-1.5">
        {attributeOptions.map((attrOption, idx) => {
          const isColor = attrOption.attributeType === "color";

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
              {idx < attributeOptions.length - 1 && (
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

interface ProductVariantSelectProps {
  variants: ProductVariant[];
  selectedVariantId: number | null;
  onVariantChange: (variant: ProductVariant) => void;
  className?: string;
}

const ProductVariantSelect = ({
  variants,
  selectedVariantId,
  onVariantChange,
  className,
}: ProductVariantSelectProps) => {
  const selectedVariant = variants.find((v) => v.id === selectedVariantId);

  return (
    <Select
      value={selectedVariantId?.toString() ?? ""}
      onValueChange={(value) => {
        const variantId = parseInt(value, 10);
        const variant = variants.find((v) => v.id === variantId);
        if (variant) {
          onVariantChange(variant);
        }
      }}
    >
      <SelectTrigger className={className}>
        {selectedVariant ? (
          <VariantAttributesDisplay
            attributeOptions={sortAttributeOptions(
              selectedVariant.attributeOptions,
            )}
            stock={selectedVariant.stock}
          />
        ) : (
          <SelectValue placeholder="Elegir Variante" />
        )}
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          {variants.map((variant) => (
            <SelectItem
              key={variant.id}
              value={variant.id.toString()}
              className="w-full [&>span:last-child]:flex-1"
            >
              <VariantAttributesDisplay
                attributeOptions={sortAttributeOptions(
                  variant.attributeOptions,
                )}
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
