import { cn } from "../../lib";
import { Label } from "../ui/label";

interface RadioGrupShippingLabelProps
  extends React.ComponentProps<typeof Label> {}

const RadioGroupShippingLabel = ({
  className,
  ...props
}: RadioGrupShippingLabelProps) => {
  return (
    <Label
      className={cn(
        `
        px-4 py-2 w-full space-y-1
        inline-flex flex-col items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50
        text-gray-500 hover:text-primary
        peer-aria-checked:text-primary peer-aria-checked:bg-accent
        bg-background hover:bg-accent
        cursor-pointer
      `,
        className
      )}
      {...props}
    />
  );
};

export default RadioGroupShippingLabel;
