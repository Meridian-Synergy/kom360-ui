<script setup lang="ts">
import { onBeforeUnmount, onMounted, useId } from 'vue'

/**
 * KAppShell : gabarit d'application en L (PLAYBOOK 04-APP, « en L, jamais en T »).
 *
 *   ┌──────────┬──────────────────────────┐
 *   │ MARQUE   │  barre (outils, langue)   │  colonne pleine hauteur
 *   ├──────────┤──────────────────────────┤  barre = zone de contenu seulement
 *   │ nav      │  contenu                  │
 *   │ compte   │                           │
 *   └──────────┴──────────────────────────┘
 *
 * La colonne monte jusqu'en haut et son en-tête porte la marque, dans le coin
 * supérieur gauche. La barre ne couvre que le contenu.
 *
 * Pièges vécus, tous traités ici :
 * 1. `sticky`, pas `fixed`, sur grand écran : la colonne reste dans le flux.
 * 2. Tiroir fermé = `visibility: hidden` EN PLUS de `transform` : sinon la
 *    colonne hors écran reste cliquable et intercepte le tap sur le hamburger.
 * 3. UNE seule instance de colonne, pour le bureau comme pour le tiroir.
 * 4. La marque de la barre n'existe QUE sous le point de bascule, et la règle
 *    qui l'affiche vient APRÈS la règle de base (à spécificité égale, l'ordre
 *    de cascade tranche).
 *
 * Emplacements : `brand` (en-tête de colonne ; repris dans la barre sur mobile),
 * `nav` (reçoit `close` pour fermer le tiroir après un choix), `side-footer`
 * (compte, réglages), `bar` (outils de la barre), défaut (contenu), `footer`.
 * L'état du tiroir se pilote en `v-model:open` ; fermer au changement de route
 * est le travail de l'app (`watch(route)`), le DS ne connaît pas le routeur.
 */
const open = defineModel<boolean>('open', { default: false })

withDefaults(defineProps<{
  /** Nom accessible du bouton d'ouverture du menu (traduit par l'app) */
  menuLabel?: string
  /** Nom accessible du voile qui ferme le menu */
  closeLabel?: string
  /** Nom accessible de la colonne de navigation */
  navLabel?: string
}>(), {
  menuLabel: 'Open menu',
  closeLabel: 'Close menu',
  navLabel: 'Main navigation',
})

const sideId = useId()

function close() {
  open.value = false
}
function onKey(e: KeyboardEvent) {
  if (e.key === 'Escape' && open.value) close()
}
onMounted(() => document.addEventListener('keydown', onKey))
onBeforeUnmount(() => document.removeEventListener('keydown', onKey))
</script>

<template>
  <div class="k-shell">
    <slot name="banner" />
    <div class="k-shell__body">
      <!-- Une seule colonne pour le bureau et le tiroir (piège 3). Un `div` et
           non un `aside` : le repère de navigation est le `nav` qu'elle contient. -->
      <div
        :id="sideId"
        class="k-shell__side"
        :class="{ 'k-shell__side--open': open }"
      >
        <div class="k-shell__brand"><slot name="brand" /></div>
        <nav class="k-shell__nav" :aria-label="navLabel"><slot name="nav" :close="close" /></nav>
        <div v-if="$slots['side-footer']" class="k-shell__side-footer"><slot name="side-footer" :close="close" /></div>
      </div>

      <button
        v-if="open"
        type="button"
        class="k-shell__scrim"
        :aria-label="closeLabel"
        @click="close"
      />

      <div class="k-shell__content">
        <header class="k-shell__bar">
          <button
            type="button"
            class="k-shell__burger"
            :aria-label="menuLabel"
            :aria-expanded="open"
            :aria-controls="sideId"
            @click="open = !open"
          >
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor"
                 stroke-width="2" aria-hidden="true">
              <path d="M4 6h16M4 12h16M4 18h16" stroke-linecap="round" />
            </svg>
          </button>
          <div class="k-shell__bar-brand"><slot name="brand" /></div>
          <div class="k-shell__bar-tools"><slot name="bar" /></div>
        </header>
        <main class="k-shell__main"><slot /></main>
        <footer v-if="$slots.footer" class="k-shell__footer"><slot name="footer" /></footer>
      </div>
    </div>
  </div>
</template>

<style scoped>
.k-shell {
  min-height: 100dvh;
  display: flex;
  flex-direction: column;
  background: var(--k-color-bg, #F7F7F9);
  color: var(--k-color-text, #1F2430);
}
.k-shell__body {
  flex: 1;
  display: flex;
  align-items: stretch;
  min-height: 0;
}

.k-shell__side {
  flex: none;
  width: var(--k-shell-side-width, 232px);
  position: sticky;
  top: 0;
  height: 100dvh;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  background: var(--k-color-surface, #FFFFFF);
  border-right: 1px solid var(--k-color-border, #DADCE3);
}
.k-shell__brand {
  display: flex;
  align-items: center;
  min-height: var(--k-shell-bar-height, 60px);
  padding: 0 var(--k-space-md, 16px);
  border-bottom: 1px solid var(--k-color-border, #DADCE3);
}
.k-shell__nav {
  flex: 1;
  padding: var(--k-space-sm, 8px);
}
.k-shell__side-footer {
  padding: var(--k-space-sm, 8px);
  border-top: 1px solid var(--k-color-border, #DADCE3);
}

.k-shell__content {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
}
.k-shell__bar {
  position: sticky;
  top: 0;
  z-index: 20;
  display: flex;
  align-items: center;
  gap: var(--k-space-sm, 8px);
  min-height: var(--k-shell-bar-height, 60px);
  padding: 0 var(--k-space-md, 16px);
  background: var(--k-color-surface, #FFFFFF);
  border-bottom: 1px solid var(--k-color-border, #DADCE3);
}
.k-shell__bar-tools {
  margin-left: auto;
  display: flex;
  align-items: center;
  gap: var(--k-space-sm, 8px);
}
.k-shell__main {
  flex: 1;
  min-width: 0;
}
.k-shell__footer {
  padding: var(--k-space-md, 16px);
  font-size: var(--k-text-xs, 0.75rem);
  color: var(--k-color-muted, #5B6275);
  border-top: 1px solid var(--k-color-border, #DADCE3);
}

/* Règles de base : hors tiroir, ni hamburger, ni marque dans la barre, ni voile. */
.k-shell__burger,
.k-shell__bar-brand,
.k-shell__scrim {
  display: none;
}

.k-shell__burger {
  align-items: center;
  justify-content: center;
  min-width: 44px;
  min-height: 44px;
  border: 1px solid var(--k-color-border, #DADCE3);
  border-radius: var(--k-radius-md, 8px);
  background: transparent;
  color: var(--k-color-text, #1F2430);
  cursor: pointer;
}

/* ⚠️ Ces règles viennent APRÈS les règles de base : placées avant, elles
 * perdraient la cascade et la marque s'afficherait deux fois (ou jamais). */
@media (max-width: 900px) {
  .k-shell__side {
    position: fixed;
    inset: 0 auto 0 0;
    z-index: 40;
    width: 268px;
    max-width: 84vw;
    transform: translateX(-100%);
    visibility: hidden;
    transition: transform 180ms ease, visibility 180ms;
  }
  .k-shell__side--open {
    transform: none;
    visibility: visible;
  }
  .k-shell__scrim {
    display: block;
    position: fixed;
    inset: 0;
    z-index: 30;
    border: 0;
    background: rgba(31, 36, 48, 0.45);
    cursor: pointer;
  }
  .k-shell__burger { display: inline-flex; }
  .k-shell__bar-brand { display: flex; align-items: center; }
}
@media (prefers-reduced-motion: reduce) {
  .k-shell__side { transition: none; }
}
</style>
