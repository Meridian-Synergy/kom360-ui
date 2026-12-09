<script setup lang="ts">
/**
 * KWordmark : le mot-symbole « Kom360 » (contrat J1, § 4 : texte, pas de logo dessiné).
 *
 * « Kom » à l'encre, « 360 » en corail. Les deux moitiés sont des `span`
 * accolés, sans espace : un lecteur d'écran lit « Kom360 » d'un seul mot.
 * `as` permet de le rendre en lien (`NuxtLink`, `a`) ou en titre.
 */
withDefaults(defineProps<{
  size?: 'sm' | 'md' | 'lg'
  as?: string | object
}>(), { size: 'md', as: 'span' })
</script>

<template>
  <component :is="as" class="k-wordmark" :class="`k-wordmark--${size}`"><span class="k-wordmark__kom">Kom</span><span class="k-wordmark__num">360</span></component>
</template>

<style scoped>
.k-wordmark {
  display: inline-flex;
  align-items: baseline;
  font-family: var(--k-font-sans, system-ui, sans-serif);
  font-weight: 800;
  letter-spacing: -0.02em;
  line-height: 1;
  text-decoration: none;
  white-space: nowrap;
}
.k-wordmark__kom { color: var(--k-color-text, #1F2430); }
.k-wordmark__num { color: var(--k-color-primary-text, #C2410C); }
.k-wordmark--sm { font-size: 1.125rem; }
.k-wordmark--md { font-size: 1.5rem; }
.k-wordmark--lg { font-size: 2.25rem; }
</style>
