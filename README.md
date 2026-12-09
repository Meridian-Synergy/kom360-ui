# kom360-ui

Design system de Kom360 : composants Vue 3 préfixés `K`, tokens CSS `--k-*`,
Storybook. Consommé par `kom360-app` et `kom360-web` (Nuxt 3).

## Importer depuis une app Nuxt 3

```jsonc
// package.json
"dependencies": { "kom360-ui": "github:Meridian-Synergy/kom360-ui" }
```

```css
/* assets/css/main.css : les deux couches, une fois */
@import "kom360-ui/tokens/tokens.css";
@import "kom360-ui/tokens/base.css";
```

```ts
// nuxt.config.ts
export default defineNuxtConfig({
  css: ['~/assets/css/main.css'],
})
```

```vue
<script setup lang="ts">
import { KAppShell, KBadge, KButton, KLoadingState, KWordmark } from 'kom360-ui'
</script>
```

Les sources `.vue` sont compilées par le Vite du consommateur : pas de `dist`,
pas de plugin. Le thème sombre s'active par `data-theme="dark"` sur `<html>`
(c'est l'app qui le pose, `KThemeToggle` ne fait qu'émettre).

Drapeaux du `KLocaleSwitcher` : le DS n'émet que les classes `fi fi-xx`. L'app
fournit une feuille réduite aux locales servies (fr, en `gb`, es), **jamais**
`flag-icons.min.css` entier (cf. POC_PLAYBOOK 02-DS-UI).

⚠️ Le consommateur épingle un commit dans son `pnpm-lock.yaml` (forme
`codeload.github.com/…/tar.gz/<sha>`). Une correction ici n'arrive chez lui
qu'après remontée du sha. Ne pas utiliser `pnpm update kom360-ui`, qui réécrit
la résolution en `git+https` (l'image Docker de build n'a pas `git`).

## Développer

```bash
pnpm install
git config core.hooksPath .githooks   # une fois par clone : pre-push = pnpm verify
pnpm storybook                         # atelier sur :6006
pnpm verify                            # lint + typecheck + test + build Storybook
```
