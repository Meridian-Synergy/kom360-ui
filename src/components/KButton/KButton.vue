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
 *   primary   → l'action principale de la page (aplat menthe)
 *   secondary → neutre, retour, annuler
 *   accent    → action secondaire mise en avant (teinte menthe, texte de marque)
 *   danger    → arrêt et suppression (« Arrêt d'urgence » : rouge plein)
 *   ghost     → tertiaire, en ligne
 *
 * Charte, règle 2 : un bouton porte la MARQUE, jamais un état. Pas de variante
 * `success`, `warning` ou `info` ; `danger` est la seule exception assumée.
 * Une variante inconnue retombe sur `secondary`, avec un avertissement.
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

const VARIANTS = ['primary', 'secondary', 'accent', 'danger', 'ghost'] as const
const resolvedVariant = computed(() => {
  if ((VARIANTS as readonly string[]).includes(props.variant)) return props.variant
  console.warn(`[KButton] variante « ${props.variant} » refusée : un bouton porte la marque, pas un état (charte, règle 2).`)
  return 'secondary'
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
    :class="[`k-button--${resolvedVariant}`, `k-button--${size}`, { 'k-button--block': block, 'k-button--loading': loading }]"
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
  /* Pas `inherit` : un bouton posé dans une cellule chiffrée (Space Mono) ou
   * une étiquette `.k-caps` garde la police des boutons (vécu 2026-12-10). */
  font-family: var(--k-font-sans, system-ui, sans-serif);
  font-weight: 600;
  letter-spacing: 0.01em;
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
  background: var(--k-primary-solid, #0B766F);
  color: var(--k-primary-on, #FFFFFF);
}
.k-button--primary:hover:not(:disabled):not([aria-disabled='true']) {
  background: var(--k-primary-hover, #095E58);
}

.k-button--secondary {
  background: transparent;
  border-color: var(--k-color-border, #DADCE3);
  color: var(--k-color-text, #1F2430);
}
.k-button--secondary:hover:not(:disabled):not([aria-disabled='true']) {
  border-color: var(--k-color-muted, #5B6275);
}

.k-button--accent {
  background: var(--k-primary-tint, #E0F2F0);
  color: var(--k-primary-text, #0B766F);
}
.k-button--accent:hover:not(:disabled):not([aria-disabled='true']) {
  border-color: var(--k-primary-text, #0B766F);
}

.k-button--danger {
  background: var(--k-danger-solid, #B91C1C);
  color: var(--k-danger-on, #FFFFFF);
}

.k-button--ghost {
  background: transparent;
  color: var(--k-primary-text, #0B766F);
}
.k-button--ghost:hover:not(:disabled):not([aria-disabled='true']) {
  background: var(--k-primary-tint, #E0F2F0);
}

.k-button__spinner { flex-shrink: 0; }
</style>
