/**
 * Kom360 design system : point d'entrée public.
 *
 * Consommé en dépendance DIRECTE (`"kom360-ui": "github:Meridian-Synergy/kom360-ui"`,
 * archive GitHub épinglée au commit dans le verrou du consommateur), pas publié
 * sur npm. Les sources `.vue` sont compilées par le Vite du consommateur.
 *
 * Le consommateur importe aussi les deux couches CSS, une fois :
 *   @import "kom360-ui/tokens/tokens.css";
 *   @import "kom360-ui/tokens/base.css";
 */
export { default as KAppShell } from './components/KAppShell/KAppShell.vue'
export { default as KBadge } from './components/KBadge/KBadge.vue'
export { default as KButton } from './components/KButton/KButton.vue'
export { default as KLoadingState } from './components/KLoadingState/KLoadingState.vue'
export { default as KLocaleSwitcher } from './components/KLocaleSwitcher/KLocaleSwitcher.vue'
export { default as KSpinner } from './components/KSpinner/KSpinner.vue'
export { default as KThemeToggle } from './components/KThemeToggle/KThemeToggle.vue'
export { default as KWordmark } from './components/KWordmark/KWordmark.vue'
