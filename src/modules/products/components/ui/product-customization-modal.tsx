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

const ProductCustomizationModal = () => {
  const [logoPositionsQueryResult] = useLogoPositionsQuery();

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button size="lg" className="uppercase h-12">
          <IoMdCart className="mr-2 text-xl" />
          Continuar con la compra
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Logotipo</DialogTitle>
          <DialogDescription>Sube tu logotipo personalizado</DialogDescription>
        </DialogHeader>
        <div className="space-y-3">
          <ImageFormField name="icon" imageClassName="object-contain" />

          <QueryMatcher queryResult={logoPositionsQueryResult}>
            {({ results: positions }) => (
              <Select>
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
        </div>
        <DialogFooter>
          <Button type="submit">
            <IoMdCart className="mr-2 text-xl" />
            Continuar
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default ProductCustomizationModal;
