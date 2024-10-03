import logoWithText from "@/assets/logo_with_text.png";
import { useAuth } from "@/modules/auth/context/auth-context";
import { Input } from "@/modules/shared/components/ui/input";
import { IoMdCart } from "react-icons/io";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/modules/shared/components/ui/dropdown-menu";
import { Link } from "react-router-dom";
import { Button } from "../ui/button";
import Notifications from "../../../notifications/components/data-display/notifications";

const TopSearchBar = () => {
  const { isAuthenticated, logout, user } = useAuth();

  return (
    <div className="flex items-center h-16">
      <Link to="/" className="flex-shrink-0">
        <img src={logoWithText} alt="Tu estampa" className="h-8 sm:h-10" />
      </Link>

      <Input
        className="hidden sm:block sm:w-64 md:w-[400px] lg:w-[600px] mx-auto"
        placeholder="¿Qué estás buscando?"
      />

      <div className="ml-auto flex items-center space-x-3">
        {isAuthenticated ? (
          <>
            <Link to="/checkout">
              <IoMdCart className="text-primary text-xl sm:text-2xl" />
            </Link>
            <Notifications />

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button type="button" size="sm">
                  {user ? `${user.firstName} ${user.lastName}` : "Mi cuenta"}
                </Button>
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
          <Link to="login">
            <Button>Acceder</Button>
          </Link>
        )}
      </div>

      <Input
        className="block sm:hidden w-full mt-2"
        placeholder="¿Qué estás buscando?"
      />
    </div>
  );
};

export default TopSearchBar;
