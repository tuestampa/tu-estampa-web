import logoWithText from "@/assets/logo_with_text.png";
import { useAuth } from "@/modules/auth/context/auth-context";
import { Input } from "@/modules/shared/components/ui/input";
import { IoMdCart, IoMdLogIn } from "react-icons/io";
import { IoMdNotifications } from "react-icons/io";
import { FaUserCircle } from "react-icons/fa";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/modules/shared/components/ui/dropdown-menu";
import { Link } from "react-router-dom";

const TopSearchBar = () => {
  const { isAuthenticated, logout } = useAuth();

  return (
    <div className="flex items-center h-16 px-4 sm:px-6 lg:px-8">
      <Link to="/" className="flex-shrink-0">
        <img src={logoWithText} alt="Tu estampa" className="h-8 sm:h-10" />
      </Link>

      <Input
        className="hidden sm:block sm:w-64 md:w-[400px] lg:w-[600px] mx-auto"
        placeholder="¿Qué estás buscando?"
      />

      <div className="ml-auto flex items-center space-x-2">
        {isAuthenticated ? (
          <>
            <IoMdCart className="text-primary text-xl sm:text-2xl" />
            <IoMdNotifications className="text-primary text-xl sm:text-2xl" />

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button>
                  <FaUserCircle className="text-primary text-xl sm:text-2xl" />
                </button>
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
            <IoMdLogIn className="text-primary text-xl sm:text-2xl" />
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
