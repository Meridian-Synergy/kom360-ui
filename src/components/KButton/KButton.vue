<script setup lang="ts">
import { computed, type Component } from 'vue'
import KSpinner from '../KSpinner/KSpinner.vue'

/**
 * KButton : le système de CTA unique de Kom360.
 *
 * ⚠️ UN seul système de boutons par app : ne jamais mélanger des classes
 * `.btn-*` et ce composant (vécu wp360 2026-07-15 : CTA divergents pour la même
 * action d'une page à l'autre).
 *
 * Taxonomie figée, décidée une fois :
 *   primary   → l'action principale de la page
 *   secondary → neutre, retour, annuler
 *   accent    → action secondaire mise en avant (sarcelle)
 *   danger    → action destructive
 *   ghost     → tertiaire, en ligne
 *
 * Toutes les variantes suivent le thème : pas de prop `dark`, pas de surface en dur.
 */
const props = withDefaults(defineProps<{
  variant?: 'primary' | 'secondary' | 'accent' | 'danger' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  /** Rend un <a> (lien sortant) */
  href?: string
  /**
   * Rend un autre élément ou composant, typiquement `NuxtLink`.
   * ⚠️ Pour naviguer DANS l'app, `:as="NuxtLink"` et non `href` : un `<a>` nu
   * recharge la page entière.
   */
  as?: string | Component
  type?: 'button' | 'submit' | 'reset'
  disabled?: boolean
  /** Spinner + interaction bloquée ; le libellé reste pour la stabilité de la mise en page */
  loading?: boolean
  block?: boolean
}>(), {
  variant: 'primary',
  size: 'md',
  type: 'button',
})

const isDisabled = computed(() => props.disabled || props.loading)
const tag = computed(() => props.as ?? (props.href ? 'a' : 'button'))
const isNativeButton = computed(() => tag.value === 'button')

/**
 * Attributs natifs construits en OMETTANT ce qui ne s'applique pas, jamais en
 * liant `undefined` : sur un composant passé à `as`, un `:href="undefined"`
 * descend jusqu'à sa racine et efface le `href` qu'il vient de poser (vécu
 * machinery360 : CTA parfait à l'écran, qui ne menait nulle part).
 */
const nativeAttrs = computed(() => {
  const attrs: Record<string, unknown> = {}
  if (props.loading) attrs['aria-busy'] = 'true'

  if (isNativeButton.value) {
    attrs.type = props.type
    if (isDisabled.value) attrs.disabled = true
    return attrs
  }
  // `disabled` n'existe pas sur un lien : on retire la cible et on annonce.
  if (props.href && !isDisabled.value) attrs.href = props.href
  if (isDisabled.value) attrs['aria-disabled'] = 'true'
  return attrs
})
const spinnerSize = computed(() => (props.size === 'lg' ? 18 : props.size === 'sm' ? 12 : 14))
</script>

<template>
  <component
    :is="tag"
    class="k-button"
    :class="[`k-button--${variant}`, `k-button--${size}`, { 'k-button--block': block, 'k-button--loading': loading }]"
    v-bind="nativeAttrs"
  >
    <KSpinner v-if="loading" :size="spinnerSize" class="k-button__spinner" />
    <slot />
  </component>
</template>

<style scoped>
.k-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--k-space-sm, 8px);
  border: 1px solid transparent;
  border-radius: var(--k-radius-md, 8px);
  font-family: inherit;
  font-weight: 600;
  line-height: 1.2;
  text-decoration: none;
  cursor: pointer;
  transition: background var(--k-transition, 0.18s ease),
              border-color var(--k-transition, 0.18s ease),
              color var(--k-transition, 0.18s ease);
}
.k-button:disabled,
.k-button[aria-disabled='true'] {
  opacity: 0.55;
  cursor: not-allowed;
  /* `aria-disabled` annonce mais n'empêche rien : on coupe aussi le clic. */
  pointer-events: none;
}
.k-button--block { width: 100%; }

/* Cible tactile de 44 px en md/lg (WCAG 2.5.8 demande 24 px au minimum). */
.k-button--sm { padding: 6px 12px;  font-size: var(--k-text-xs, 0.75rem);  min-height: 32px; }
.k-button--md { padding: 10px 18px; font-size: var(--k-text-sm, 0.875rem); min-height: 44px; }
.k-button--lg { padding: 14px 26px; font-size: var(--k-text-md, 1rem);     min-height: 52px; }

.k-button--primary {
  background: var(--k-color-primary, #C2410C);
  color: var(--k-color-on-primary, #FFFFFF);
}
.k-button--primary:hover:not(:disabled):not([aria-disabled='true']) {
  background: var(--k-color-primary-hover, #9A3412);
}

.k-button--secondary {
  background: transparent;
  border-color: var(--k-color-border, #E4E4E0);
  color: var(--k-color-text, #1F2430);
}
.k-button--secondary:hover:not(:disabled):not([aria-disabled='true']) {
  border-color: var(--k-color-muted, #5B6170);
}

.k-button--accent {
  background: var(--k-color-accent, #0F766E);
  color: var(--k-color-on-accent, #FFFFFF);
}

.k-button--danger {
  background: var(--k-color-danger, #B91C1C);
  color: var(--k-color-on-danger, #FFFFFF);
}

.k-button--ghost {
  background: transparent;
  color: var(--k-color-primary-text, #C2410C);
}
.k-button--ghost:hover:not(:disabled):not([aria-disabled='true']) {
  background: color-mix(in srgb, var(--k-color-primary, #C2410C) 10%, transparent);
}

.k-button__spinner { flex-shrink: 0; }
</style>
