<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, useId } from 'vue'

/**
 * KModal : fenêtre modale sur l'élément natif `<dialog>`, ouvert par `showModal()`.
 *
 * Le navigateur fournit la couche supérieure, la page derrière rendue inerte,
 * le focus gardé dans la fenêtre et rendu à l'ouvreur à la fermeture, Échap,
 * et le rôle annoncé. Contrat (repris de WpModal) : la fenêtre est ouverte tant
 * qu'elle est MONTÉE (`v-if` chez l'appelant) et elle émet `close`.
 *
 * ⚠️ Échap n'est jamais laissé au navigateur : il fermerait le `<dialog>` alors
 * que l'appelant le croit ouvert. On intercepte `cancel` et on émet `close`.
 * ⚠️ Une infobulle téléportée dans `body` passe SOUS un `<dialog>` modal, quel
 * que soit son `z-index` : téléporter dans le dialog.
 */
withDefaults(defineProps<{
  title: string
  /** Nom accessible du bouton de fermeture (traduit par l'app) */
  closeLabel?: string
  maxWidth?: string
}>(), {
  closeLabel: 'Close',
  maxWidth: '480px',
})

const emit = defineEmits<{ close: [] }>()

const dialog = ref<HTMLDialogElement | null>(null)
const titleId = useId()
let previousOverflow = ''

// Clic sur le voile (le `<dialog>` lui-même, hors carte) : raccourci souris.
function onDialogClick(e: MouseEvent) {
  if (e.target === e.currentTarget) emit('close')
}
function onCancel(e: Event) {
  e.preventDefault()
  emit('close')
}

onMounted(() => {
  const el = dialog.value
  if (!el) return
  previousOverflow = document.documentElement.style.overflow
  document.documentElement.style.overflow = 'hidden'
  if (!el.open) el.showModal()
})
onBeforeUnmount(() => {
  document.documentElement.style.overflow = previousOverflow
  // `close()` AVANT le démontage : c'est lui qui rend le focus à l'ouvreur.
  if (dialog.value?.open) dialog.value.close()
})
</script>

<template>
  <dialog
    ref="dialog"
    class="k-modal"
    :aria-labelledby="titleId"
    @click="onDialogClick"
    @cancel="onCancel"
  >
    <div class="k-modal__card" :style="{ maxWidth }">
      <div class="k-modal__header">
        <h2 :id="titleId" class="k-modal__title">{{ title }}</h2>
        <button type="button" class="k-modal__close" :aria-label="closeLabel" @click="emit('close')">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor"
               stroke-width="2" aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18" stroke-linecap="round" />
          </svg>
        </button>
      </div>
      <div class="k-modal__body"><slot /></div>
      <div v-if="$slots.footer" class="k-modal__footer"><slot name="footer" /></div>
    </div>
  </dialog>
</template>

<style scoped>
/* Le `<dialog>` couvre l'écran, transparent, et centre la carte : c'est lui
 * qui reçoit le clic « à côté ». Ses styles natifs sont neutralisés. */
.k-modal {
  position: fixed;
  inset: 0;
  width: 100%;
  height: 100%;
  max-width: none;
  max-height: none;
  margin: 0;
  border: 0;
  padding: var(--k-space-md, 16px);
  background: transparent;
  overflow: auto;
  color: inherit;
}
.k-modal[open] {
  display: flex;
  align-items: center;
  justify-content: center;
}
.k-modal::backdrop {
  background: rgba(21, 23, 28, 0.6);
}
.k-modal__card {
  width: 100%;
  margin: auto;
  background: var(--k-color-surface, #FFFFFF);
  color: var(--k-color-text, #1F2430);
  border: 1px solid var(--k-color-border, #E4E4E0);
  border-radius: var(--k-radius-lg, 14px);
  box-shadow: var(--k-shadow-lg, 0 12px 40px rgba(31, 36, 48, 0.18));
  overflow: hidden;
  animation: k-modal-in 0.18s ease;
}
@keyframes k-modal-in {
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: none; }
}
.k-modal__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--k-space-md, 16px);
  padding: var(--k-space-md, 16px) var(--k-space-lg, 24px);
  border-bottom: 1px solid var(--k-color-border, #E4E4E0);
}
.k-modal__title {
  margin: 0;
  font-size: var(--k-text-md, 1rem);
  font-weight: 700;
}
.k-modal__close {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 44px;
  min-height: 44px;
  margin-right: -10px;
  border: 0;
  border-radius: var(--k-radius-md, 8px);
  background: transparent;
  color: var(--k-color-muted, #5B6170);
  cursor: pointer;
}
.k-modal__close:hover { color: var(--k-color-text, #1F2430); }
.k-modal__body { padding: var(--k-space-lg, 24px); }
.k-modal__footer {
  display: flex;
  justify-content: flex-end;
  gap: var(--k-space-sm, 8px);
  padding: var(--k-space-md, 16px) var(--k-space-lg, 24px);
  border-top: 1px solid var(--k-color-border, #E4E4E0);
}
</style>
