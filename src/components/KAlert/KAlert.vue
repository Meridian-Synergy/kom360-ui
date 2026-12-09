<script setup lang="ts">
import { computed } from 'vue'

/**
 * KAlert: inline message block (info / success / warning / error).
 *
 * Distinct from the three loading/empty/error states: this is a message ABOUT
 * something, not a state OF something. Don't use it as an empty state.
 *
 * The `assertive` variant is announced immediately by screen readers: reserve
 * it for errors the user must act on now; everything else stays polite.
 */
const props = withDefaults(defineProps<{
  variant?: 'info' | 'success' | 'warning' | 'error'
  /** Optional heading above the message */
  title?: string
  /** Announce immediately (role="alert") instead of politely */
  assertive?: boolean
}>(), { variant: 'info' })

const role = computed(() => (props.assertive || props.variant === 'error' ? 'alert' : 'status'))
</script>

<template>
  <div class="k-alert" :class="`k-alert--${variant}`" :role="role">
    <p v-if="title" class="k-alert__title">{{ title }}</p>
    <div class="k-alert__body"><slot /></div>
  </div>
</template>

<style scoped>
.k-alert {
  border: 1px solid;
  border-left-width: 4px;
  border-radius: var(--k-radius-md, 8px);
  padding: var(--k-space-md, 16px);
  font-size: var(--k-text-sm, 0.875rem);
  /* Tint the page surface with the status hue instead of hard-coding a pastel:
   * the result stays readable in both themes because it derives from the
   * consumer's own surface token. */
  background: color-mix(in srgb, var(--k-alert-hue) 8%, var(--k-color-surface, #FFFFFF));
  border-color: color-mix(in srgb, var(--k-alert-hue) 45%, transparent);
  border-left-color: var(--k-alert-hue);
  color: var(--k-color-text, #1F2430);
}
.k-alert--info    { --k-alert-hue: var(--k-color-info, #1D4ED8); }
.k-alert--success { --k-alert-hue: var(--k-color-success, #166534); }
.k-alert--warning { --k-alert-hue: var(--k-color-warning, #92400E); }
.k-alert--error   { --k-alert-hue: var(--k-color-error, #B91C1C); }

.k-alert__title {
  margin: 0 0 var(--k-space-xs, 4px);
  font-weight: 700;
}
.k-alert__body :deep(p:last-child) { margin-bottom: 0; }
.k-alert__body :deep(p:first-child) { margin-top: 0; }
</style>
