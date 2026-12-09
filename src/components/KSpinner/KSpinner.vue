<script setup lang="ts">
import { computed } from 'vue'

/**
 * KSpinner : l'indicateur de chargement unique de Kom360.
 *
 * Anneau de points dont l'opacité décroît, qui tourne d'un bloc. Lisible sur
 * fond clair comme sombre : la traîne s'efface par opacité, pas par une
 * couleur figée.
 *
 * Animation autonome : ne dépend jamais d'un `@keyframes` du consommateur.
 * Décoratif par défaut (`aria-hidden`) ; avec `label`, il est annoncé
 * (`role="status"`). Pour une page ou une section : KLoadingState.
 */
const props = withDefaults(defineProps<{
  /** Diamètre en pixels */
  size?: number
  /** Nom accessible ; présent, le spinner est annoncé au lieu d'être décoratif */
  label?: string
}>(), { size: 32 })

const COUNT = 12
const dots = computed(() =>
  Array.from({ length: COUNT }, (_, i) => ({
    angle: (360 / COUNT) * i,
    opacity: 0.12 + 0.88 * ((i + 1) / COUNT),
  })),
)
const radius = computed(() => props.size * 0.38)
const dotSize = computed(() => Math.max(2, props.size * 0.16))
</script>

<template>
  <span
    class="k-spinner"
    :style="{ width: `${size}px`, height: `${size}px` }"
    :role="label ? 'status' : undefined"
    :aria-label="label || undefined"
    :aria-hidden="label ? undefined : true"
  >
    <span
      v-for="(d, i) in dots"
      :key="i"
      class="k-spinner__dot"
      :style="{
        width: `${dotSize}px`,
        height: `${dotSize}px`,
        opacity: d.opacity,
        transform: `translate(-50%, -50%) rotate(${d.angle}deg) translateY(-${radius}px)`,
      }"
    />
  </span>
</template>

<style scoped>
.k-spinner {
  position: relative;
  display: inline-flex;
  flex-shrink: 0;
  animation: k-spin 1.1s linear infinite;
}
.k-spinner__dot {
  position: absolute;
  top: 50%;
  left: 50%;
  border-radius: 50%;
  background: currentColor;
}
@keyframes k-spin {
  to { transform: rotate(360deg); }
}
/* Garder un indice de mouvement, ralenti, pour qui réduit les animations :
 * la règle globale de base.css les neutralise, celle-ci rend un indicateur utilisable. */
@media (prefers-reduced-motion: reduce) {
  .k-spinner {
    animation-duration: 2.2s !important;
    animation-iteration-count: infinite !important;
  }
}
</style>
