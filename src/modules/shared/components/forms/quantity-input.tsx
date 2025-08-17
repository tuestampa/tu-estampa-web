import { cn } from "@/modules/shared/lib";
import { useCallback } from "react";
import { IoMdAdd, IoMdRemove } from "react-icons/io";

const QuantityInputButton = (props: React.ComponentProps<"button">) => (
  <button
    {...props}
    type="button"
    className="h-9 w-9 flex-shrink-0 inline-flex items-center justify-center text-primary"
  />
);

interface QuantityInputProps extends React.ComponentProps<"input"> {
  value?: number;
  onValueChange?: (value: number) => void;
  minQuantity?: number;
  className?: string;
}

const QuantityInput = ({
  value,
  onValueChange,
  onChange,
  minQuantity = 1,
  className,
  ...props
}: QuantityInputProps) => {
  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      onChange?.(e);
      onValueChange?.(+e.target.value);
    },
    [onChange, onValueChange]
  );

  const handleAdd = useCallback(() => {
    if (typeof value !== "undefined" && onValueChange) {
      onValueChange(value + 1);
    }
  }, [value, onValueChange]);

  const handleSubstract = useCallback(() => {
    if (typeof value !== "undefined" && value > minQuantity && onValueChange) {
      onValueChange(value - 1);
    }
  }, [value, onValueChange]);

  return (
    <div
      className={cn(
        "h-9 w-32 flex border shadow rounded-md focus-within:ring-1 ring-primary focus-within:border focus-within:border-primary",
        className
      )}
    >
      <QuantityInputButton onClick={handleSubstract}>
        <IoMdRemove />
      </QuantityInputButton>
      <input
        {...props}
        type="number"
        min={minQuantity}
        className="
          w-full text-sm focus:outline-none text-center
          [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none
        "
        value={value}
        onChange={handleChange}
      />
      <QuantityInputButton onClick={handleAdd}>
        <IoMdAdd />
      </QuantityInputButton>
    </div>
  );
};

export default QuantityInput;
