<script setup lang="ts">
/**
 * KCard : surface de regroupement (titre facultatif, corps, pied facultatif).
 *
 * Fond et bordure par tokens de surface : jamais de fond clair codé en dur,
 * qui deviendrait gris sur gris dans l'autre thème (vécu wp360 2026-07-15).
 * `as` permet de rendre un `section`, un `article` ou un lien.
 */
withDefaults(defineProps<{
  title?: string
  as?: string
  /** Niveau du titre, pour garder une hiérarchie correcte dans la page */
  headingLevel?: 2 | 3 | 4
  padding?: 'sm' | 'md' | 'lg'
}>(), { as: 'div', headingLevel: 3, padding: 'md' })
</script>

<template>
  <component :is="as" class="k-card" :class="`k-card--${padding}`">
    <header v-if="title || $slots.header" class="k-card__header">
      <slot name="header">
        <component :is="`h${headingLevel}`" class="k-card__title">{{ title }}</component>
      </slot>
    </header>
    <div class="k-card__body"><slot /></div>
    <footer v-if="$slots.footer" class="k-card__footer"><slot name="footer" /></footer>
  </component>
</template>

<style scoped>
.k-card {
  display: flex;
  flex-direction: column;
  gap: var(--k-space-md, 16px);
  background: var(--k-color-surface, #FFFFFF);
  color: var(--k-color-text, #1F2430);
  border: 1px solid var(--k-color-border, #DADCE3);
  border-radius: var(--k-radius-lg, 14px);
  box-shadow: var(--k-shadow-sm, 0 1px 3px rgba(31, 36, 48, 0.08));
}
.k-card--sm { padding: var(--k-space-md, 16px); }
.k-card--md { padding: var(--k-space-lg, 24px); }
.k-card--lg { padding: var(--k-space-xl, 40px); }
.k-card__title {
  margin: 0;
  font-size: var(--k-text-lg, 1.25rem);
  font-weight: 700;
}
/*
 * A field placed DIRECTLY in a card is alone on its line: it measures its own
 * content. KField's `height: 100%` (meant for fields stretched side by side by
 * a grid) resolved against the card body here, once the card itself was
 * stretched by a page grid: the field filled the body, its control fell to the
 * bottom and the rest of the card spilled out under the next card (Kom360,
 * Plages horaires, 17/12). Fields nested in a grid inside the card keep it.
 */
.k-card__body > :slotted(.k-field) { height: auto; }
.k-card__footer {
  display: flex;
  justify-content: flex-end;
  gap: var(--k-space-sm, 8px);
  padding-top: var(--k-space-md, 16px);
  border-top: 1px solid var(--k-color-border, #DADCE3);
}
</style>
