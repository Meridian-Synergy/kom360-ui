<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, useId, useTemplateRef } from 'vue'

/**
 * KLocaleSwitcher : sélecteur de langue en DROPDOWN à drapeaux.
 *
 * ⚠️ Décision du PLAYBOOK (02-DS-UI) : déclencheur `drapeau + nom + chevron`
 * puis liste `role="listbox"`. Jamais une liste à plat, jamais un `<select>`
 * natif (il ne sait pas afficher un drapeau).
 *
 * Le DS est i18n-agnostique : l'app fournit `{ code, name, flag }` et pilote en
 * `v-model` ; le composant n'appelle jamais `setLocale`. Kom360 sert fr, en, es :
 *   [{ code: 'fr', name: 'Français', flag: 'fr' },
 *    { code: 'en', name: 'English',  flag: 'gb' },   // drapeau ≠ langue
 *    { code: 'es', name: 'Español',  flag: 'es' }]
 *
 * Les drapeaux sont des classes `fi fi-xx` (flag-icons). ⚠️ La feuille est
 * fournie par l'APP, réduite aux locales servies ; ne jamais importer
 * `flag-icons.min.css` entier dans un consommateur (534 requêtes mesurées).
 *
 * Clavier : Entrée/Espace/Flèche bas ouvrent et placent le focus sur l'option
 * courante ; flèches pour circuler ; Entrée/Espace choisit ; Échap ferme et
 * rend le focus au déclencheur. Clic extérieur (en capture) ferme.
 */
const props = withDefaults(defineProps<{
  modelValue: string
  /** Défauté : une prop oubliée rend une liste vide, jamais une exception de rendu. */
  locales?: { code: string, name: string, flag: string }[]
  /** Nom accessible du déclencheur et de la liste (traduit par l'app) */
  label?: string
}>(), {
  locales: () => [],
  label: 'Language',
})

const emit = defineEmits<{ 'update:modelValue': [code: string] }>()

const open = ref(false)
const root = useTemplateRef<HTMLElement>('root')
const trigger = useTemplateRef<HTMLButtonElement>('trigger')
const options = useTemplateRef<HTMLElement[]>('options')
const listId = useId()

const current = computed(() =>
  props.locales.find(l => l.code === props.modelValue) ?? props.locales[0])

async function focusOption(index: number) {
  await nextTick()
  const list = options.value ?? []
  if (!list.length) return
  list[(index + list.length) % list.length]?.focus()
}

function openMenu() {
  open.value = true
  const i = props.locales.findIndex(l => l.code === props.modelValue)
  focusOption(i < 0 ? 0 : i)
}

function close(returnFocus = false) {
  open.value = false
  if (returnFocus) trigger.value?.focus()
}

function select(code: string) {
  emit('update:modelValue', code)
  close(true)
}

function onTriggerKey(e: KeyboardEvent) {
  if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
    e.preventDefault()
    openMenu()
  }
}

function onOptionKey(e: KeyboardEvent, index: number, code: string) {
  if (e.key === 'ArrowDown') { e.preventDefault(); focusOption(index + 1) }
  else if (e.key === 'ArrowUp') { e.preventDefault(); focusOption(index - 1) }
  else if (e.key === 'Home') { e.preventDefault(); focusOption(0) }
  else if (e.key === 'End') { e.preventDefault(); focusOption(-1) }
  else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); select(code) }
  else if (e.key === 'Tab') close()
}

// Capture : un élément qui arrête la propagation ne doit pas laisser le menu ouvert.
function onDocClick(e: MouseEvent) {
  if (open.value && root.value && !root.value.contains(e.target as Node)) close()
}
function onDocKey(e: KeyboardEvent) {
  if (e.key === 'Escape' && open.value) close(true)
}

onMounted(() => {
  document.addEventListener('click', onDocClick, true)
  document.addEventListener('keydown', onDocKey)
})
onBeforeUnmount(() => {
  document.removeEventListener('click', onDocClick, true)
  document.removeEventListener('keydown', onDocKey)
})
</script>

<template>
  <div ref="root" class="k-locale">
    <button
      ref="trigger"
      type="button"
      class="k-locale__trigger"
      :aria-label="current ? `${label} (${current.name})` : label"
      :aria-expanded="open"
      aria-haspopup="listbox"
      :aria-controls="open ? listId : undefined"
      @click="open ? close() : openMenu()"
      @keydown="onTriggerKey"
    >
      <span v-if="current" :class="`fi fi-${current.flag}`" class="k-locale__flag" aria-hidden="true" />
      <!-- Masqué sous 48rem : le nom est répété dans la liste. -->
      <span class="k-locale__name">{{ current?.name }}</span>
      <svg class="k-locale__chevron" viewBox="0 0 24 24" width="16" height="16"
           fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
        <path d="M6 9l6 6 6-6" stroke-linecap="round" stroke-linejoin="round" />
      </svg>
    </button>

    <ul v-if="open" :id="listId" class="k-locale__menu" role="listbox" :aria-label="label">
      <li
        v-for="(locale, i) in locales"
        :key="locale.code"
        ref="options"
        role="option"
        :lang="locale.code"
        :aria-selected="locale.code === modelValue"
        class="k-locale__option"
        :class="{ 'k-locale__option--active': locale.code === modelValue }"
        tabindex="-1"
        @click="select(locale.code)"
        @keydown="onOptionKey($event, i, locale.code)"
      >
        <span :class="`fi fi-${locale.flag}`" class="k-locale__flag" aria-hidden="true" />
        {{ locale.name }}
        <svg v-if="locale.code === modelValue" class="k-locale__check" viewBox="0 0 24 24" width="16" height="16"
             fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true">
          <path d="M5 12l5 5 9-10" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.k-locale { position: relative; display: inline-block; }

.k-locale__trigger {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-height: 44px;
  padding: 0 10px;
  border: 1px solid var(--k-color-border, #E4E4E0);
  border-radius: var(--k-radius-md, 8px);
  background: transparent;
  color: var(--k-color-text, #1F2430);
  font-family: inherit;
  font-size: var(--k-text-sm, 0.875rem);
  font-weight: 600;
  cursor: pointer;
}
.k-locale__trigger:hover { border-color: var(--k-color-muted, #5B6170); }

.k-locale__flag {
  display: inline-block;
  width: 20px;
  height: 15px;
  border-radius: 2px;
  flex-shrink: 0;
  background-size: cover;
  /* Liseré : un drapeau à dominante blanche disparaîtrait sur fond clair. */
  box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.12);
}

.k-locale__menu {
  position: absolute;
  right: 0;
  top: calc(100% + 4px);
  z-index: 30;
  min-width: 180px;
  margin: 0;
  padding: 4px;
  list-style: none;
  background: var(--k-color-surface, #FFFFFF);
  border: 1px solid var(--k-color-border, #E4E4E0);
  border-radius: var(--k-radius-md, 8px);
  box-shadow: var(--k-shadow-md, 0 4px 20px rgba(31, 36, 48, 0.12));
  max-height: 60vh;
  overflow-y: auto;
}
.k-locale__option {
  display: flex;
  align-items: center;
  gap: 10px;
  min-height: 40px;
  padding: 0 10px;
  border-radius: var(--k-radius-sm, 4px);
  font-size: var(--k-text-sm, 0.875rem);
  color: var(--k-color-text, #1F2430);
  cursor: pointer;
}
.k-locale__option:hover,
.k-locale__option:focus-visible { background: var(--k-color-bg, #FAFAF9); }
.k-locale__option--active { font-weight: 700; }
.k-locale__check { margin-left: auto; color: var(--k-color-primary-text, #C2410C); }

@media (max-width: 48rem) {
  /* Drapeau seul sur mobile : le sélecteur ne doit pas manger une ligne. */
  .k-locale__name { display: none; }
  .k-locale__trigger { padding: 0 8px; }
}
</style>
