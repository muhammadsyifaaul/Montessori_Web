/**
 * whatsapp — build a wa.me deep-link.
 *
 * buildWhatsAppUrl(wa_number, wa_message)
 *   wa_number  International digits only, no +, e.g. "6281234567890".
 *              Returns '' when number is empty or contains no digits.
 *   wa_message Pre-filled text; URL-encoded automatically.
 *
 * Returns:
 *   "https://wa.me/<digits>?text=<encoded>"  when number is valid
 *   ""                                        when number is empty / invalid
 */
export function buildWhatsAppUrl(waNumber: string, waMessage: string = ''): string {
  const digits = waNumber.replace(/\D/g, '')
  if (!digits) return ''

  const base = `https://wa.me/${digits}`
  if (!waMessage) return base

  return `${base}?text=${encodeURIComponent(waMessage)}`
}
