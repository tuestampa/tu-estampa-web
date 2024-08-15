import ImageFormField from "@/modules/shared/components/forms/image-form-field";
import { Button } from "@/modules/shared/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/modules/shared/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/modules/shared/components/ui/select";
import { IoMdCart } from "react-icons/io";
import { useLogoPositionsQuery } from "../../queries/product-queries";
import QueryMatcher from "@/modules/shared/components/data-display/query-matcher";
import { UseFormReturn } from "react-hook-form";
import { ShoppingCartSchema } from "@/modules/shopping-cart/zod-schemas/shopping-cart-schemas";
import {
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/modules/shared/components/ui/form";
import LoadingInput from "@/modules/shared/components/forms/loading-field";
import LoadingInputError from "@/modules/shared/components/forms/loading-field-error";
import { useNavigate } from "react-router-dom";
import { useShoppingCartStore } from "@/modules/shopping-cart/stores/shopping-cart-store";

export interface ProductCustomizationModalProps {
  trigger: React.ReactNode;
  form: UseFormReturn<ShoppingCartSchema>;
}

const ProductCustomizationModal = ({
  trigger,
  form,
}: ProductCustomizationModalProps) => {
  const [logoPositionsQueryResult] = useLogoPositionsQuery();
  const navigate = useNavigate();
  const initShoppingCart = useShoppingCartStore((state) => state.init);

  const handleContinue = form.handleSubmit((values) => {
    initShoppingCart(values);
    navigate("/checkout");
  });

  return (
    <Dialog>
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Logotipo</DialogTitle>
          <DialogDescription>Sube tu logotipo personalizado</DialogDescription>
        </DialogHeader>
        <div className="space-y-3">
          <div className="flex justify-center">
            <FormField
              control={form.control}
              name="customization.logo"
              render={({ field }) => (
                <FormItem className="w-full max-w-52">
                  <FormControl>
                    <ImageFormField
                      className="max-w-52"
                      imageClassName="object-contain"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <FormField
            control={form.control}
            name="customization.logoPosition"
            render={({ field }) => (
              <FormItem>
                <FormControl>
                  <QueryMatcher
                    queryResult={logoPositionsQueryResult}
                    loadingFallback={<LoadingInput />}
                    errorFallback={(props) => <LoadingInputError {...props} />}
                  >
                    {({ results: positions }) => (
                      <Select
                        defaultValue={field.value}
                        onValueChange={field.onChange}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Posición del logo" />
                        </SelectTrigger>
                        <SelectContent>
                          {positions.map((position) => (
                            <SelectItem key={position.id} value={position.id}>
                              {position.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    )}
                  </QueryMatcher>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
        <DialogFooter>
          {/* <Link to="/checkout"> */}
          <Button type="button" onClick={handleContinue}>
            <IoMdCart className="mr-2 text-xl" />
            Continuar
          </Button>
          {/* </Link> */}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default ProductCustomizationModal;
