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
import { useForm } from "react-hook-form";
import {
  createShoppingCartItemSchema,
  CreateShoppingCartItemSchema,
  defaultCreateShoppingCartItemValues,
  PartialShoppingCartItemSchema,
} from "@/modules/shopping-cart/zod-schemas/shopping-cart-schemas-v2";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/modules/shared/components/ui/form";
import { useLocation, useNavigate } from "react-router-dom";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createShoppingCartV2 } from "@/modules/shopping-cart/api/shopping-cart-api";
import { useUploadMedia } from "@/modules/media/queries/media-queries";
import { AxiosError } from "axios";
import { useToast } from "@/modules/shared/components/ui/use-toast";
import { Textarea } from "@/modules/shared/components/ui/text-area";
import { isAxios401 } from "@/modules/shared/components/axios";
import { deleteAuth } from "@/modules/auth/util/auth-storage";
import { type ProductPrintingArea } from "@/modules/listings/entities/product-printing-area";
import { apiAsset } from "@/modules/shared/util/url";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useRef, useState } from "react";
import { CgSpinner } from "react-icons/cg";
import { FIVE_MB_SIZE } from "@/modules/shared/lib";

export interface ProductCustomizationModalV2Props {
  partialValues: PartialShoppingCartItemSchema;
  storeId: string;
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  printingAreas: ProductPrintingArea[];
}

const ProductCustomizationModalV2 = ({
  partialValues,
  storeId,
  isOpen,
  onOpenChange,
  printingAreas,
}: ProductCustomizationModalV2Props) => {
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const { toast } = useToast();

  const location = useLocation();

  const form = useForm<CreateShoppingCartItemSchema>({
    resolver: zodResolver(createShoppingCartItemSchema),
    defaultValues: defaultCreateShoppingCartItemValues(partialValues),
  });

  useEffect(() => {
    for (const [key, value] of Object.entries(partialValues)) {
      form.setValue(key as keyof CreateShoppingCartItemSchema, value as never);
    }
  }, [partialValues, form]);

  const logoUrl = form.watch("logoUrl");
  const [localPreview, setLocalPreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const uploadMutation = useUploadMedia({
    onSuccess: (data) => {
      form.setValue("logoUrl", data.url, { shouldValidate: true });
    },
  });

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > FIVE_MB_SIZE) {
      toast({
        title: "Archivo muy grande",
        description: "La imagen no debe superar los 5MB",
        className: "bg-red-500 text-white",
      });
      e.target.value = "";
      return;
    }

    setLocalPreview(URL.createObjectURL(file));
    form.setValue("logoUrl", "", { shouldValidate: false });
    uploadMutation.mutate(file);
  };

  const createShoppingCartMutation = useMutation({
    mutationFn: createShoppingCartV2,
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["shopping-carts"] });
      navigate(`/carrito-de-compra/${data.id}/checkout`);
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
            navigate("/login", { state: { redirectTo: location.pathname } });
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
    createShoppingCartMutation.mutate({
      storeId,
      items: [values],
    });
  });

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>Logotipo</DialogTitle>
          <DialogDescription>
            Sube tu logotipo personalizado
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <div className="space-y-3">
            <FormField
              control={form.control}
              name="logoUrl"
              render={() => (
                <FormItem>
                  <FormLabel>Imagen del logotipo</FormLabel>
                  <FormControl>
                    <div>
                      <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={handleFileChange}
                      />
                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        disabled={uploadMutation.isPending}
                        className="w-full rounded-md border border-dashed border-gray-300 p-4 text-sm text-muted-foreground hover:border-primary hover:text-primary transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        {uploadMutation.isPending
                          ? "Subiendo imagen..."
                          : logoUrl
                            ? "Cambiar imagen"
                            : "Seleccionar imagen"}
                      </button>
                    </div>
                  </FormControl>
                  {uploadMutation.isPending && localPreview && (
                    <div className="flex justify-center relative">
                      <img
                        src={localPreview}
                        alt="Preview del logotipo"
                        className="max-w-52 max-h-52 object-contain rounded border opacity-50"
                      />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <CgSpinner className="text-4xl animate-spin text-primary" />
                      </div>
                    </div>
                  )}
                  {logoUrl && !uploadMutation.isPending && (
                    <div className="flex justify-center">
                      <img
                        src={localPreview ?? logoUrl}
                        alt="Preview del logotipo"
                        className="max-w-52 max-h-52 object-contain rounded border"
                      />
                    </div>
                  )}
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="productPrintingAreaId"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Área de impresión</FormLabel>
                  <FormControl>
                    <Select value={field.value} onValueChange={field.onChange}>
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
              name="notes"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>
                    Notas sobre la personalización (opcional)
                  </FormLabel>
                  <FormControl>
                    <Textarea {...field} value={field.value ?? ""} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
        </Form>
        <DialogFooter>
          <Button
            type="button"
            onClick={handleContinue}
            isLoading={createShoppingCartMutation.isPending}
            disabled={uploadMutation.isPending}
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
