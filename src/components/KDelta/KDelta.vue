<script setup lang="ts">
import { computed } from 'vue'

/**
 * KDelta : une variation chiffrée (▲ +38, ▼ −4, = 0).
 *
 * Charte, règle 3 : jamais la couleur seule. La flèche (SVG, triangle haut ou
 * bas, ou signe égal) ET le signe (+, − typographique U+2212) sont toujours
 * rendus ; la couleur d'état ne fait que doubler le sens. Règle 4 : c'est le
 * SEUL élément d'un graphique ou d'une tuile qui prend une couleur d'état
 * (`--k-chart-up` / `--k-chart-down`), les séries restent en marque.
 *
 * `goodWhen="down"` inverse la lecture quand baisser est une bonne nouvelle
 * (erreurs, délai de réponse) : la flèche suit la valeur, la couleur suit le sens.
 * Chiffres en Space Mono (`--k-font-mono`).
 */
const props = withDefaults(defineProps<{
  value: number
  /** Suffixe accolé au nombre (« % », « pts ») */
  unit?: string
  goodWhen?: 'up' | 'down'
  /** Locale du format des nombres (séparateurs) */
  locale?: string
}>(), { unit: '', goodWhen: 'up', locale: 'fr-FR' })

const direction = computed(() => (props.value > 0 ? 'up' : props.value < 0 ? 'down' : 'flat'))
const tone = computed(() => {
  if (direction.value === 'flat') return 'neutral'
  return direction.value === props.goodWhen ? 'good' : 'bad'
})
const sign = computed(() => (direction.value === 'up' ? '+' : direction.value === 'down' ? '−' : ''))
const magnitude = computed(() => new Intl.NumberFormat(props.locale).format(Math.abs(props.value)))
</script>

<template>
  <span class="k-delta" :class="[`k-delta--${direction}`, `k-delta--${tone}`]">
    <svg class="k-delta__arrow" width="10" height="10" viewBox="0 0 10 10" aria-hidden="true" focusable="false">
      <path v-if="direction === 'up'" d="M5 1.5l4 7H1z" fill="currentColor" />
      <path v-else-if="direction === 'down'" d="M5 8.5l4-7H1z" fill="currentColor" />
      <path v-else d="M1.5 3.5h7M1.5 6.5h7" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" />
    </svg>
    <span class="k-delta__value">{{ sign }}{{ magnitude }}{{ unit }}</span>
  </span>
</template>

<style scoped>
.k-delta {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-family: var(--k-font-mono, ui-monospace, monospace);
  font-variant-numeric: tabular-nums;
  font-weight: 700;
  white-space: nowrap;
}
.k-delta--good    { color: var(--k-chart-up, #166534); }
.k-delta--bad     { color: var(--k-chart-down, #B91C1C); }
.k-delta--neutral { color: var(--k-neutral-text, #5B6275); }
.k-delta__arrow { flex-shrink: 0; }
</style>
