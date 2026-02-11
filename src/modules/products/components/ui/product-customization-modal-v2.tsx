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
import { UseFormReturn } from "react-hook-form";
import {
  CreateShoppingCartSchema,
  ShoppingCartSchema,
} from "@/modules/shopping-cart/zod-schemas/shopping-cart-schemas";
import {
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/modules/shared/components/ui/form";
import { useNavigate } from "react-router-dom";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createShippingCart } from "@/modules/shopping-cart/api/shopping-cart-api";
import { exhaustiveSwitch } from "@/modules/shared/lib";
import { AxiosError } from "axios";
import { useToast } from "@/modules/shared/components/ui/use-toast";
import { Textarea } from "@/modules/shared/components/ui/text-area";
import { isAxios401 } from "@/modules/shared/components/axios";
import { deleteAuth } from "@/modules/auth/util/auth-storage";
import { type ProductPrintingArea } from "@/modules/listings/entities/product-printing-area";
import { apiAsset } from "@/modules/shared/util/url";
import { z } from "zod";

export interface ProductCustomizationModalV2Props {
  form: UseFormReturn<ShoppingCartSchema>;
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  printingAreas: z.infer<typeof ProductPrintingArea>[];
}

const ProductCustomizationModalV2 = ({
  form,
  isOpen,
  onOpenChange,
  printingAreas,
}: ProductCustomizationModalV2Props) => {
  const queryClient = useQueryClient();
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
          error.response.data.errors as Record<string, string[]>,
        ).forEach((fieldErrors) =>
          toast({
            title: "Error de compra",
            description: fieldErrors[0],
            className: "bg-red-500 text-white",
          }),
        );
      } else if (isAxios401(error)) {
        toast({
          title: "Error de compra",
          description: "Debes iniciar sesión para continuar",
          className: "bg-red-500 text-white",
          onClick: () => {
            deleteAuth();
            navigate("/login");
          },
        });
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
          notes: values.customization.notes,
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
          notes: values.customization.notes,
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
      <DialogContent className="sm:max-w-[500px]">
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
                <FormItem className="flex flex-col items-center">
                  <FormControl>
                    <ImageFormField
                      className="max-w-52"
                      imageClassName="object-contain"
                      {...field}
                    />
                  </FormControl>
                  <FormDescription>
                    El tamaño máximo es de 5MB y los formatos permitidos son:
                    .jpg, .jpeg, .png
                  </FormDescription>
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
                <FormLabel>Área de impresión</FormLabel>
                <FormControl>
                  <Select
                    defaultValue={field.value}
                    onValueChange={field.onChange}
                  >
                    <SelectTrigger className="h-20">
                      <SelectValue placeholder="Selecciona un área de impresión" />
                    </SelectTrigger>
                    <SelectContent>
                      {printingAreas.map((area) => (
                        <SelectItem key={area.id} value={area.id}>
                          <div className="flex items-center gap-2">
                            <img
                              src={apiAsset(area.imageUrl)}
                              alt={area.name}
                              className="size-16 rounded object-cover"
                            />
                            <span>{area.name}</span>
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="customization.notes"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Notas sobre la personalización (opcional)</FormLabel>
                <FormControl>
                  <Textarea {...field} />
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

export default ProductCustomizationModalV2;
