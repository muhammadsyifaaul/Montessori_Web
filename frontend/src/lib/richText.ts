/**
 * richText — converts the **bold** and _italic_ markers used in
 * docs/CONTENT.md into safe inline HTML elements.
 *
 * Rules:
 *   **text**  → <strong>text</strong>
 *   _text_    → <em>text</em>
 *
 * The output is safe to bind with v-html ONLY on strings that originate
 * from src/content/id.ts (static, trusted, never from user input).
 * Never use v-html on strings from external sources.
 *
 * Usage in a component:
 *   import { renderRichText } from '@/lib/richText'
 *   <span v-html="renderRichText(text)" />
 */

/** Escape any HTML special characters that may appear in content strings. */
function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

/**
 * Convert **bold** and _italic_ markers to safe HTML.
 * The input is first HTML-escaped so no injected markup can survive.
 */
export function renderRichText(text: string): string {
  return escapeHtml(text)
    // **bold** → <strong>bold</strong>
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    // _italic_ → <em>italic</em>  (word-boundary aware: not inside a word)
    .replace(/(?<![a-zA-Z0-9])_(.+?)_(?![a-zA-Z0-9])/g, '<em>$1</em>')
}

/**
 * Returns true when the string contains any rich-text markers.
 * Useful for conditionally switching between plain text and v-html bindings.
 */
export function hasRichText(text: string): boolean {
  return /\*\*|(?<![a-zA-Z0-9])_.*?_(?![a-zA-Z0-9])/.test(text)
}
