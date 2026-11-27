/**
 * contact — safe href builders for email and telephone links.
 *
 * mailHref(email)  → "mailto:user@example.com"  or "" when empty / invalid
 * telHref(phone)   → "tel:+<digits>"             or "" when empty / no digits
 */

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

/**
 * Returns a mailto: href or '' if the address is missing or obviously invalid.
 */
export function mailHref(email: string): string {
  const trimmed = email.trim()
  if (!trimmed || !EMAIL_RE.test(trimmed)) return ''
  return `mailto:${trimmed}`
}

/**
 * Returns a tel: href with digits only (preceded by +) or '' if no digits.
 * Input may be in any local format, e.g. "(0291) 123-456" or "6281234567890".
 */
export function telHref(phone: string): string {
  const digits = phone.replace(/\D/g, '')
  if (!digits) return ''
  return `tel:+${digits}`
}
