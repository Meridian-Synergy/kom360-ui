<script setup lang="ts">
import { computed } from 'vue'

/**
 * KStatusIcon : l'icône d'un état (règle 3 de la charte, « jamais la couleur seule »).
 *
 *   success → coche     warning → point d'exclamation    danger → croix
 *   info    → « i »     neutral → tiret
 *
 * Une forme différente par état : un daltonien, un écran monochrome ou une
 * impression en noir lisent l'état sans la couleur. SVG `aria-hidden` (jamais
 * un glyphe ✓ ✕ : dessin variable selon l'OS, vocalisé par les lecteurs
 * d'écran) ; le SENS est porté par le libellé posé à côté, par le parent.
 * La couleur suit `currentColor`.
 */
export type KStatus = 'success' | 'warning' | 'danger' | 'info' | 'neutral'

const props = withDefaults(defineProps<{
  status: KStatus
  size?: number
}>(), { size: 14 })

/** Tracés en 16 × 16, trait de 2 : lisibles dès 12 px. */
const PATHS: Record<KStatus, string[]> = {
  success: ['M3.5 8.5l3 3 6-7'],
  warning: ['M8 3v6.5', 'M8 12.5v.5'],
  danger: ['M4 4l8 8', 'M12 4l-8 8'],
  info: ['M8 7v6', 'M8 3.5v.5'],
  neutral: ['M4 8h8'],
}
const paths = computed(() => PATHS[props.status] ?? PATHS.neutral)
</script>

<template>
  <svg
    class="k-status-icon"
    :class="`k-status-icon--${status}`"
    :width="size"
    :height="size"
    viewBox="0 0 16 16"
    fill="none"
    stroke="currentColor"
    stroke-width="2"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
    focusable="false"
  >
    <path v-for="d in paths" :key="d" :d="d" />
  </svg>
</template>

<style scoped>
.k-status-icon { flex-shrink: 0; }
</style>
