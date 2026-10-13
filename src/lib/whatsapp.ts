export const WHATSAPP_E164 = "51900999312";
export const WHATSAPP_DISPLAY = "+51 900 999 312";

export function whatsappHref(message?: string) {
  const base = `https://wa.me/${WHATSAPP_E164}`;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}
