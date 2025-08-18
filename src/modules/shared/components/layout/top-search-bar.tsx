import logoWithText from "@/assets/logo_with_text.png";
import { useAuth } from "@/modules/auth/context/auth-context";
import { Input } from "@/modules/shared/components/ui/input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/modules/shared/components/ui/dropdown-menu";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "../ui/button";
import Notifications from "../../../notifications/components/data-display/notifications";
import { useState } from "react";
import { useToast } from "../ui/use-toast";
import { useMediaQuery } from "@/modules/shared/hooks/use-media-query";
import { FaCircleUser } from "react-icons/fa6";
import ShoppingCartLink from "@/modules/shopping-cart/components/shopping-cart-link";
import FavoritesLink from "@/modules/shared/components/layout/favorites-link";
import { makeEncodedStrictCriteria } from "@/modules/shared/util/criteria";

const TopSearchBarInput = () => {
  const { toast } = useToast();
  const navigate = useNavigate();
  const [search, setSearch] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (search.length < 2) {
      toast({
        title: "Búsqueda",
        description: "Ingresa al menos 2 caracteres",
      });
      return;
    }

    setSearch("");

    navigate(
      `/comprar?criteria=${makeEncodedStrictCriteria({
        filters: [{ field: "search", operator: "contains", value: search }],
      })}`
    );
  };

  return (
    <form
      className="order-1 lg:order-none w-full max-w-[600px] mt-3 lg:mt-0 lg:mx-auto"
      onSubmit={handleSubmit}
    >
      <Input
        placeholder="¿Qué estás buscando?"
        required
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
    </form>
  );
};

const TopSearchBar = () => {
  const { isAuthenticated, logout, user } = useAuth();
  const matches640px = useMediaQuery("(min-width: 640px)");

  return (
    <div className="flex items-center flex-wrap lg:flex-nowrap pt-4">
      <Link to="/" className="flex-shrink-0">
        <img src={logoWithText} alt="Tu estampa" className="h-8 sm:h-10" />
      </Link>

      <TopSearchBarInput />

      <div className="ml-auto flex items-center space-x-3">
        {isAuthenticated ? (
          <>
            <ShoppingCartLink />

            <Notifications />

            <FavoritesLink />

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                {matches640px ? (
                  <Button type="button" size="sm">
                    {user ? `${user.firstName} ${user.lastName}` : "Mi cuenta"}
                  </Button>
                ) : (
                  <button type="button">
                    <FaCircleUser className="text-primary text-xl sm:text-2xl" />
                  </button>
                )}
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-40">
                <DropdownMenuLabel>Mi cuenta</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link to="/mi-cuenta/perfil" className="w-full">
                    Perfil
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem onSelect={logout}>
                  Cerrar Sesión
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </>
        ) : (
          <Link to="acceder">
            <Button>Acceder</Button>
          </Link>
        )}
      </div>
    </div>
  );
};

export default TopSearchBar;
