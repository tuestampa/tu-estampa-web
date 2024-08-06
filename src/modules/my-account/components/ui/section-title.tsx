import { cn } from "@/modules/shared/lib";
import { cva, VariantProps } from "class-variance-authority";

const titleVariants = cva("text-2xl font-semibold mb-3", {
  variants: {
    variant: {
      default: "text-primary",
      black: "text-gray-700",
    },
  },
  defaultVariants: {
    variant: "default",
  },
});

export interface SectionTitleProps
  extends React.HTMLAttributes<HTMLHeadingElement>,
    VariantProps<typeof titleVariants> {}

const SectionTitle = ({ className, variant, ...props }: SectionTitleProps) => {
  return (
    <h2 className={cn(titleVariants({ variant, className }))} {...props} />
  );
};

export default SectionTitle;
