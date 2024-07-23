import { cn } from "../../lib";
import { Label } from "../ui/label";

interface RadioGrupButtonLabelProps
  extends React.ComponentProps<typeof Label> {}

const RadioGroupButtonLabel = ({
  className,
  ...props
}: RadioGrupButtonLabelProps) => {
  return (
    <Label
      className={cn(
        `
        h-9 px-4 py-2 w-full
        inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50
        peer-aria-checked:bg-primary peer-aria-checked:text-white
        border border-input bg-background shadow-sm hover:bg-accent hover:text-accent-foreground
        cursor-pointer
      `,
        className
      )}
      {...props}
    />
  );
};
// peer-aria-checked:border-primary peer-aria-checked:ring-1 peer-aria-checked:ring-primary
export default RadioGroupButtonLabel;
