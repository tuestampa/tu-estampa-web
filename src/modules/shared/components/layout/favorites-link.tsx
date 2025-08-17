import { IoMdHeart } from "react-icons/io";
import { Link } from "react-router-dom";

export default function FavoritesLink() {
  return (
    <Link to="/mi-cuenta/favoritos" title="Ir a favoritos">
      <IoMdHeart className="text-primary text-xl sm:text-2xl" />
    </Link>
  );
}
