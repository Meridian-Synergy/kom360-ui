<script setup lang="ts">
/**
 * KContainer: the shared horizontal content rail.
 *
 * Single source of truth for max-width + inline padding, so the left edge of
 * titles aligns vertically within a page and is identical across pages. Any
 * page that rolls its own max-width will drift from every other page.
 */
withDefaults(defineProps<{
  /** `narrow` for reading-width content (forms, articles) */
  width?: 'default' | 'narrow' | 'wide'
  /** Semantic element to render */
  as?: string
}>(), { width: 'default', as: 'div' })
</script>

<template>
  <component :is="as" class="k-container" :class="`k-container--${width}`">
    <slot />
  </component>
</template>

<style scoped>
.k-container {
  width: 100%;
  margin-inline: auto;
  padding-inline: var(--k-rail-pad, 24px);
  max-width: var(--k-rail-max, 1200px);
}
.k-container--narrow { max-width: 720px; }
.k-container--wide   { max-width: 1440px; }

@media (max-width: 640px) {
  .k-container { padding-inline: var(--k-rail-pad-mobile, 16px); }
}
</style>
