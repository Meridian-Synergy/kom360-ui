<script setup lang="ts">
/**
 * KEmptyState : l'état VIDE d'une liste ou d'une section.
 *
 * Trois états distincts, à ne jamais confondre (PLAYBOOK 02-DS-UI) :
 * chargement = KLoadingState ; vide = ce composant (icône + message + action) ;
 * erreur = KAlert. Un état vide dit pourquoi c'est vide et quoi faire : le
 * slot `action` reçoit le CTA (« Ajouter un compte »), pas une ligne triste.
 *
 * L'icône par défaut est un SVG décoratif ; le slot `icon` la remplace.
 */
withDefaults(defineProps<{
  title: string
  description?: string
  headingLevel?: 2 | 3 | 4
}>(), { headingLevel: 3 })
</script>

<template>
  <div class="k-empty">
    <div class="k-empty__icon">
      <slot name="icon">
        <svg viewBox="0 0 24 24" width="40" height="40" fill="none" stroke="currentColor"
             stroke-width="1.5" aria-hidden="true">
          <path d="M3 7l9-4 9 4-9 4-9-4z" stroke-linejoin="round" />
          <path d="M3 7v10l9 4 9-4V7M12 11v10" stroke-linejoin="round" />
        </svg>
      </slot>
    </div>
    <component :is="`h${headingLevel}`" class="k-empty__title">{{ title }}</component>
    <p v-if="description" class="k-empty__description">{{ description }}</p>
    <div v-if="$slots.action" class="k-empty__action"><slot name="action" /></div>
  </div>
</template>

<style scoped>
.k-empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--k-space-sm, 8px);
  padding: var(--k-space-2xl, 56px) var(--k-space-lg, 24px);
  text-align: center;
}
.k-empty__icon { color: var(--k-color-muted, #5B6170); }
.k-empty__title {
  margin: 0;
  font-size: var(--k-text-lg, 1.25rem);
  font-weight: 700;
  color: var(--k-color-text, #1F2430);
}
.k-empty__description {
  margin: 0;
  max-width: 48ch;
  font-size: var(--k-text-sm, 0.875rem);
  color: var(--k-color-muted, #5B6170);
}
.k-empty__action { margin-top: var(--k-space-sm, 8px); }
</style>
