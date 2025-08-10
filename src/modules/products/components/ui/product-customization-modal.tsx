import ImageFormField from "@/modules/shared/components/forms/image-form-field";
import { Button } from "@/modules/shared/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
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
import {
  CreateShoppingCartSchema,
  ShoppingCartSchema,
} from "@/modules/shopping-cart/zod-schemas/shopping-cart-schemas";
import {
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/modules/shared/components/ui/form";
import LoadingInput from "@/modules/shared/components/forms/loading-field";
import LoadingInputError from "@/modules/shared/components/forms/loading-field-error";
import { useNavigate } from "react-router-dom";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createShippingCart } from "@/modules/shopping-cart/api/shopping-cart-api";
import { exhaustiveSwitch } from "@/modules/shared/lib";
import { AxiosError } from "axios";
import { useToast } from "@/modules/shared/components/ui/use-toast";

export interface ProductCustomizationModalProps {
  form: UseFormReturn<ShoppingCartSchema>;
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
}

const ProductCustomizationModal = ({
  form,
  isOpen,
  onOpenChange,
}: ProductCustomizationModalProps) => {
  const queryClient = useQueryClient();
  const [logoPositionsQueryResult] = useLogoPositionsQuery();
  const navigate = useNavigate();
  const { toast } = useToast();

  const createShippingCartMutation = useMutation({
    mutationFn: createShippingCart,
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["shopping-carts"] });
      navigate(`/${data.orderNumber}/checkout`);
    },
    onError: (error) => {
      if (
        error instanceof AxiosError &&
        error.response?.status === 400 &&
        error.response?.data.errors
      ) {
        Object.values(
          error.response.data.errors as Record<string, string[]>
        ).forEach((fieldErrors) =>
          toast({
            title: "Error de compra",
            description: fieldErrors[0],
            className: "bg-red-500 text-white",
          })
        );
      } else {
        toast({
          title: "Error de compra",
          description: "Ha ocurrido un error, inténtalo de nuevo",
          className: "bg-red-500 text-white",
        });
      }
    },
  });

  const handleContinue = form.handleSubmit((values) => {
    let item: CreateShoppingCartSchema["items"][number];

    switch (values.product.type) {
      case "simple":
        item = {
          type: "simple",
          productId: values.product.id,
          quantity: values.quantity,
          logo: values.customization.logo,
          logoPosition: values.customization.logoPosition,
          printingTechniqueId: values.printingTechnique,
        };
        break;
      case "variable":
        item = {
          type: "variable",
          productId: values.product.id,
          quantity: values.quantity,
          logo: values.customization.logo,
          logoPosition: values.customization.logoPosition,
          printingTechniqueId: values.printingTechnique,
          variantIndex: values.product.variant.index,
        };
        break;
      default:
        exhaustiveSwitch(values.product);
    }

    createShippingCartMutation.mutate({
      storeId: values.storeId,
      items: [item],
    });
  });

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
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
          <Button
            type="button"
            onClick={handleContinue}
            isLoading={createShippingCartMutation.isPending}
          >
            <IoMdCart className="mr-2 text-xl" />
            Continuar
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default ProductCustomizationModal;
