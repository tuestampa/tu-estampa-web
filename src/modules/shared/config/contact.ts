// Datos de contacto de Tu Estampa para consultas de clientes.
// WhatsApp en formato internacional sin "+" ni espacios (requerido por wa.me).
export const TU_ESTAMPA_WHATSAPP = "5491170673231";

/**
 * Construye un link de WhatsApp (wa.me) con un mensaje pre-cargado.
 * @param message Texto que aparece escrito al abrir el chat.
 */
export function buildWhatsappLink(message: string): string {
  return `https://wa.me/${TU_ESTAMPA_WHATSAPP}?text=${encodeURIComponent(
    message
  )}`;
}
