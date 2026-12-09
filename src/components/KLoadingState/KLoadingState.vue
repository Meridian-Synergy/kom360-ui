<script setup lang="ts">
import KSpinner from '../KSpinner/KSpinner.vue'

/**
 * KLoadingState : le bloc de chargement d'une page ou d'une section.
 *
 * Spinner + libellé, centrés. ⚠️ Règle du PLAYBOOK : jamais de loader texte
 * seul, jamais de « Chargement… » nu, jamais de SVG de spinner recopié dans une
 * page. Le spinner est TOUJOURS rendu ; le libellé est obligatoire parce qu'il
 * donne son nom au `role="status"` (le DS est i18n-agnostique, l'app le
 * traduit) :
 *   <KLoadingState :label="t('common.loading')" />
 *
 * `hideLabel` le garde annoncé sans l'afficher, pour un bloc très compact.
 */
withDefaults(defineProps<{
  label: string
  size?: number
  hideLabel?: boolean
}>(), { size: 32 })
</script>

<template>
  <div class="k-loading-state" role="status" :aria-label="label">
    <KSpinner class="k-loading-state__spinner" :size="size" />
    <p class="k-loading-state__label" :class="{ 'k-loading-state__label--hidden': hideLabel }">{{ label }}</p>
  </div>
</template>

<style scoped>
.k-loading-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: var(--k-space-sm, 8px);
  padding: var(--k-space-2xl, 56px) var(--k-space-lg, 24px);
  text-align: center;
}
.k-loading-state__spinner { color: var(--k-color-primary-text, #C2410C); }
.k-loading-state__label {
  margin: 0;
  font-size: var(--k-text-sm, 0.875rem);
  font-weight: 600;
  color: var(--k-color-muted, #5B6170);
}
.k-loading-state__label--hidden {
  /* Masqué mais annoncé ; défini ici pour ne pas dépendre de base.css. */
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
}
</style>
