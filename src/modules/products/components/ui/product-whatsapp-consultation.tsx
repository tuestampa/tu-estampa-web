import { FaWhatsapp } from "react-icons/fa";
import { buildWhatsappLink } from "@/modules/shared/config/contact";
import { env } from "@/modules/shared/config/env";

interface ProductWhatsappConsultationProps {
  productId: string;
  productName: string;
}

/**
 * CTA de consulta por WhatsApp para la página de detalle de producto.
 * Abre un chat con Tu Estampa pre-cargando el nombre y el link del producto,
 * para clientes que tengan dudas antes de comprar.
 */
const ProductWhatsappConsultation = ({
  productId,
  productName,
}: ProductWhatsappConsultationProps) => {
  const productUrl = `${env.VITE_WEB_SITE_URL}/producto/${productId}`;
  const message = `¡Hola Tu Estampa! Tengo una consulta sobre el producto "${productName}": ${productUrl}`;

  return (
    <a
      href={buildWhatsappLink(message)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Consultar por WhatsApp sobre este producto"
      className="inline-flex items-center gap-2 rounded-md border border-[#25D366] px-4 py-2 text-sm font-medium text-[#128C7E] transition-colors hover:bg-[#25D366] hover:text-white"
    >
      <FaWhatsapp className="text-lg" />
      ¿Tenés alguna consulta? Escribinos por WhatsApp
    </a>
  );
};

export default ProductWhatsappConsultation;
