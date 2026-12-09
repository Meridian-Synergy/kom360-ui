<script setup lang="ts">
import { computed } from 'vue'

/**
 * KBadge : étiquette courte (statut, catégorie, mention BÊTA).
 *
 * La variante `beta` porte la mention obligatoire de la bêta (contrat J1, § 4),
 * sur l'App comme sur le Web. Son libellé par défaut est « Bêta » (affiché en
 * capitales par le style) ; l'app passe la traduction via `label` (« Beta »
 * en anglais et en espagnol).
 *
 * Les autres variantes teintent la surface avec la couleur d'état au lieu
 * d'un pastel codé en dur : le rendu suit le thème. Le contraste du texte sur
 * cette teinte est vérifié par test/contrast.spec.ts.
 */
const props = withDefaults(defineProps<{
  label?: string
  variant?: 'neutral' | 'primary' | 'accent' | 'success' | 'warning' | 'error' | 'info' | 'beta'
}>(), { variant: 'neutral' })

const text = computed(() => props.label ?? (props.variant === 'beta' ? 'Bêta' : ''))
</script>

<template>
  <span class="k-badge" :class="`k-badge--${variant}`">
    <slot>{{ text }}</slot>
  </span>
</template>

<style scoped>
.k-badge {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 2px 8px;
  border-radius: var(--k-radius-full, 9999px);
  font-size: var(--k-text-xs, 0.75rem);
  font-weight: 700;
  letter-spacing: 0.04em;
  line-height: 1.5;
  white-space: nowrap;
  color: var(--k-badge-hue);
  background: color-mix(in srgb, var(--k-badge-hue) 8%, var(--k-color-surface, #FFFFFF));
  border: 1px solid color-mix(in srgb, var(--k-badge-hue) 30%, transparent);
}
.k-badge--neutral { --k-badge-hue: var(--k-color-muted, #5B6170); }
.k-badge--primary { --k-badge-hue: var(--k-color-primary-text, #C2410C); }
.k-badge--accent  { --k-badge-hue: var(--k-color-accent, #0F766E); }
.k-badge--success { --k-badge-hue: var(--k-color-success, #166534); }
.k-badge--warning { --k-badge-hue: var(--k-color-warning, #92400E); }
.k-badge--error   { --k-badge-hue: var(--k-color-error, #B91C1C); }
.k-badge--info    { --k-badge-hue: var(--k-color-info, #1D4ED8); }

.k-badge--beta {
  color: var(--k-color-beta-text, #9A3412);
  background: var(--k-color-beta-bg, #FFEDD5);
  border-color: color-mix(in srgb, var(--k-color-beta-text, #9A3412) 30%, transparent);
  text-transform: uppercase;
}
</style>
