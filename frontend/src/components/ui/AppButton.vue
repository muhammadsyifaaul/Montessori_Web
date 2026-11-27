<script setup lang="ts">
/**
 * AppButton — rectangular button / link.
 *
 * Variants:
 *   primary         ink-900 fill, cream-50 text
 *   secondary       1px ink-900 outline, transparent
 *   on-dark-primary cream-50 fill, ink-900 text
 *   on-dark-secondary cream-50 outline
 *   link            underlined text, no box
 *
 * Renders <a> when `href` is provided, otherwise <button>.
 * `external` adds arrow-up-right icon, target="_blank", rel="noopener noreferrer".
 */
import IconArrowUpRight from '@/components/icons/IconArrowUpRight.vue'

type Variant = 'primary' | 'secondary' | 'on-dark-primary' | 'on-dark-secondary' | 'link'

const props = withDefaults(
  defineProps<{
    href?: string
    variant?: Variant
    external?: boolean
    disabled?: boolean
    type?: 'button' | 'submit' | 'reset'
    size?: 'sm' | 'md'
  }>(),
  {
    variant: 'primary',
    external: false,
    disabled: false,
    type: 'button',
    size: 'md',
  },
)

const tag = props.href ? 'a' : 'button'

const variantClasses: Record<Variant, string> = {
  primary:
    'bg-[var(--color-forest)] text-white border border-[var(--color-forest)] hover:opacity-90',
  secondary:
    'bg-transparent text-[var(--color-forest)] border border-[var(--color-forest)] hover:bg-[var(--color-cream-200)]',
  'on-dark-primary':
    'bg-[var(--color-cream-50)] text-[var(--color-ink-900)] border border-[var(--color-cream-50)] hover:opacity-90',
  'on-dark-secondary':
    'bg-transparent text-[var(--color-cream-50)] border border-[var(--color-cream-50)] hover:bg-white/10',
  link: 'bg-transparent border-0 underline text-[var(--color-sun-700)] hover:text-[var(--color-ink-900)] p-0',
}

const baseClasses =
  'inline-flex items-center gap-1.5 font-[var(--font-sans)] font-medium uppercase tracking-[0.1em] rounded-[var(--radius-sm)] transition-opacity duration-150 cursor-pointer select-none disabled:opacity-40 disabled:cursor-not-allowed'

const fontSizeClass = (s: 'sm' | 'md') =>
  s === 'sm' ? 'text-[0.78rem]' : 'text-[var(--text-btn)]'

const paddingClasses = (v: Variant) =>
  v === 'link' ? '' : (props.size === 'sm' ? 'px-4 py-1.5' : 'px-5 py-2.5')
</script>

<template>
  <component
    :is="tag"
    :href="href"
    :type="tag === 'button' ? type : undefined"
    :disabled="tag === 'button' && disabled ? true : undefined"
    :aria-disabled="tag === 'a' && disabled ? 'true' : undefined"
    :target="external ? '_blank' : undefined"
    :rel="external ? 'noopener noreferrer' : undefined"
    :class="[baseClasses, fontSizeClass(props.size ?? 'md'), paddingClasses(variant), variantClasses[variant]]"
  >
    <slot />
    <IconArrowUpRight v-if="external" aria-hidden="true" class="size-3.5 shrink-0" />
  </component>
</template>
