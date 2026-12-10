<script setup lang="ts">
import { computed, useSlots } from 'vue'
import KStatusIcon, { type KStatus } from '../KStatusIcon/KStatusIcon.vue'

/**
 * KBadge : étiquette courte (état, catégorie, mention BÊTA).
 *
 * Charte « Menthe ajustée », règle 3 : jamais la couleur seule. Un badge
 * d'ÉTAT (`success`, `warning`, `danger`, `info`, `neutral`) rend TOUJOURS
 * son icône (coche, exclamation, croix, « i », tiret) ET son libellé ; aucune
 * prop ne permet de retirer l'icône, et un badge sans libellé n'est pas rendu
 * (avertissement en console). Couleurs d'état = familles `--k-<état>-*`.
 *
 * Deux variantes hors état, qui ne portent aucune information par la couleur :
 *   brand → catégorie (mode « Pilote »…), teinte de marque
 *   beta  → mention obligatoire de la bêta (contrat J1, § 4), en capitales
 *           Barlow Condensed ; libellé par défaut « Bêta », traduit via `label`.
 *
 * Alias dépréciés de la charte 0.2 (à migrer dans l'App) : `error` → `danger`,
 * `primary` et `accent` → `brand`.
 */
type Variant = KStatus | 'brand' | 'beta' | 'error' | 'primary' | 'accent'

const props = withDefaults(defineProps<{
  label?: string
  variant?: Variant
}>(), { variant: 'neutral' })

const slots = useSlots()

const ALIASES: Partial<Record<Variant, KStatus | 'brand'>> = { error: 'danger', primary: 'brand', accent: 'brand' }
const kind = computed(() => ALIASES[props.variant] ?? props.variant)
const status = computed<KStatus | null>(() =>
  kind.value === 'brand' || kind.value === 'beta' ? null : (kind.value as KStatus))

const text = computed(() => props.label ?? (kind.value === 'beta' ? 'Bêta' : ''))
const hasLabel = computed(() => Boolean(text.value) || Boolean(slots.default))

if (!hasLabel.value) {
  console.warn('[KBadge] badge sans libellé refusé : la couleur seule ne dit rien (charte, règle 3).')
}
</script>

<template>
  <span v-if="hasLabel" class="k-badge" :class="`k-badge--${kind}`">
    <KStatusIcon v-if="status" :status="status" :size="12" class="k-badge__icon" />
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
  font-weight: 600;
  line-height: 1.5;
  white-space: nowrap;
  color: var(--k-badge-fg);
  background: var(--k-badge-bg);
  border: 1px solid color-mix(in srgb, var(--k-badge-fg) 25%, transparent);
}
.k-badge--success { --k-badge-fg: var(--k-success-text, #166534); --k-badge-bg: var(--k-success-bg, #DCFCE7); }
.k-badge--warning { --k-badge-fg: var(--k-warning-text, #92400E); --k-badge-bg: var(--k-warning-bg, #FEF3C7); }
.k-badge--danger  { --k-badge-fg: var(--k-danger-text, #B91C1C);  --k-badge-bg: var(--k-danger-bg, #FEE2E2); }
.k-badge--info    { --k-badge-fg: var(--k-info-text, #1D4ED8);    --k-badge-bg: var(--k-info-bg, #DBEAFE); }
.k-badge--neutral { --k-badge-fg: var(--k-neutral-text, #5B6275); --k-badge-bg: var(--k-neutral-bg, #F1F2F5); }
.k-badge--brand,
.k-badge--beta    { --k-badge-fg: var(--k-primary-text, #0B766F); --k-badge-bg: var(--k-primary-tint, #E0F2F0); }

.k-badge--beta {
  font-family: var(--k-font-condensed, 'Arial Narrow', sans-serif);
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}
</style>
