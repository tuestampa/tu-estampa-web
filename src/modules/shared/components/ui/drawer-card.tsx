import { cn } from "../../lib";

const DrawerCard = ({ className, ...props }: React.ComponentProps<"div">) => {
  return (
    <div
      className={cn(
        "relative mt-8 px-4 pb-4 pt-8 border rounded-md shadow-md text-sm",
        className
      )}
      {...props}
    />
  );
};

const DrawerCardTitle = ({
  className,
  ...props
}: React.ComponentProps<"div">) => (
  <div
    className={cn(
      "absolute px-4 h-8 -top-4 left-1/2 transform -translate-x-1/2",
      "inline-flex items-center justify-center",
      "leading-none rounded-md bg-white",
      "border shadow-md",
      className
    )}
    {...props}
  />
);

export default Object.assign(DrawerCard, {
  Title: DrawerCardTitle,
});
