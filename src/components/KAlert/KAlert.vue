<script setup lang="ts">
import { computed } from 'vue'
import KStatusIcon, { type KStatus } from '../KStatusIcon/KStatusIcon.vue'

/**
 * KAlert : bloc de message en ligne (info / success / warning / danger).
 *
 * Distinct des trois états chargement / vide / erreur : un message À PROPOS de
 * quelque chose, pas l'état DE quelque chose. Ne pas s'en servir d'état vide.
 *
 * Charte, règle 3 : l'icône d'état est toujours rendue (aucune prop ne la
 * retire), le sens ne tient jamais à la seule couleur. Couleurs : familles
 * `--k-<état>-*` (texte d'état pour le titre et l'icône, fond d'état).
 *
 * `assertive` : annoncé tout de suite par les lecteurs d'écran. Réservé aux
 * erreurs sur lesquelles agir maintenant ; le reste est poli.
 *
 * `error` reste accepté (alias déprécié de `danger`, charte 0.2).
 */
const props = withDefaults(defineProps<{
  variant?: 'info' | 'success' | 'warning' | 'danger' | 'error'
  /** Titre facultatif au-dessus du message */
  title?: string
  /** Annoncer tout de suite (role="alert") plutôt que poliment */
  assertive?: boolean
}>(), { variant: 'info' })

const status = computed<KStatus>(() => (props.variant === 'error' ? 'danger' : props.variant))
const role = computed(() => (props.assertive || status.value === 'danger' ? 'alert' : 'status'))
</script>

<template>
  <div class="k-alert" :class="`k-alert--${status}`" :role="role">
    <KStatusIcon :status="status" :size="16" class="k-alert__icon" />
    <div class="k-alert__content">
      <p v-if="title" class="k-alert__title">{{ title }}</p>
      <div class="k-alert__body"><slot /></div>
    </div>
  </div>
</template>

<style scoped>
.k-alert {
  display: flex;
  gap: var(--k-space-sm, 8px);
  align-items: flex-start;
  border: 1px solid color-mix(in srgb, var(--k-alert-fg) 35%, transparent);
  border-left: 4px solid var(--k-alert-fg);
  border-radius: var(--k-radius-md, 8px);
  padding: var(--k-space-md, 16px);
  font-size: var(--k-text-sm, 0.875rem);
  background: var(--k-alert-bg);
  color: var(--k-color-text, #1F2430);
}
.k-alert--info    { --k-alert-fg: var(--k-info-text, #1D4ED8);    --k-alert-bg: var(--k-info-bg, #DBEAFE); }
.k-alert--success { --k-alert-fg: var(--k-success-text, #166534); --k-alert-bg: var(--k-success-bg, #DCFCE7); }
.k-alert--warning { --k-alert-fg: var(--k-warning-text, #92400E); --k-alert-bg: var(--k-warning-bg, #FEF3C7); }
.k-alert--danger  { --k-alert-fg: var(--k-danger-text, #B91C1C);  --k-alert-bg: var(--k-danger-bg, #FEE2E2); }

.k-alert__icon { color: var(--k-alert-fg); margin-top: 2px; }
.k-alert__content { min-width: 0; flex: 1; }
.k-alert__title {
  margin: 0 0 var(--k-space-xs, 4px);
  font-weight: 700;
  color: var(--k-alert-fg);
}
.k-alert__body :deep(p:last-child) { margin-bottom: 0; }
.k-alert__body :deep(p:first-child) { margin-top: 0; }
</style>
