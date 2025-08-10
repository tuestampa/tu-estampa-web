import SectionTitle from "@/modules/my-account/components/ui/section-title";
import { Button } from "@/modules/shared/components/ui/button";
import { Card } from "@/modules/shared/components/ui/card";
import { IoMdCart } from "react-icons/io";
import { Link } from "react-router-dom";

export default function EmptyShoppingCart() {
  return (
    <Card className="container flex flex-col items-center justify-center space-y-4 py-10">
      <SectionTitle>Checkout</SectionTitle>
      <p>El carrito está vacío, agrega algún producto</p>
      <Link to="/comprar">
        <Button type="button">
          <IoMdCart className="mr-2 text-xl" /> Agregar productos al carrito
        </Button>
      </Link>
    </Card>
  );
}
