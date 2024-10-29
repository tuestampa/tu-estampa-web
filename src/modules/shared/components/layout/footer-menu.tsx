import { cn } from "../../lib";
import FooterMenuLinkList from "./footer-menu-link-list";

export interface FooterMenuProps extends React.HTMLAttributes<HTMLDivElement> {}

const footerMenus = [
  {
    title: "Tu estampa",
    items: [{ text: "11-2345-6789" }, { text: "info@tuestampa.com" }],
  },
  {
    title: "Menú",
    items: [
      { text: "Inicio", uri: "/" },
      { text: "¿Cómo funciona?", uri: "/ayuda" },
      { text: "¿Quienes somos?", uri: "/ayuda" },
      { text: "Preguntas Frecuentes", uri: "/ayuda" },
    ],
  },
  {
    title: "Recursos",
    items: [
      { text: "Terminos y condiciones" },
      { text: "Politica y Privacidad" },
    ],
  },
  {
    title: "Ayuda",
    items: [
      { text: "Pagos y compras", uri: "/ayuda" },
      { text: "Diseños y perzonalización", uri: "/ayuda" },
      { text: "Envios", uri: "/ayuda" },
    ],
  },
];

const FooterMenu = ({ className, ...props }: FooterMenuProps) => {
  return (
    <div
      className={cn(
        "py-10 grid gap-y-4 gap-x-3 sm:grid-cols-2 lg:grid-cols-4",
        className
      )}
      {...props}
    >
      {footerMenus.map((menu) => (
        <FooterMenuLinkList
          key={menu.title}
          title={menu.title}
          items={menu.items}
        />
      ))}
    </div>
  );
};

export default FooterMenu;
