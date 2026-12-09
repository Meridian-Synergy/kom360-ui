# CLAUDE.md : kom360-ui

Design system Kom360 (Vue 3 + Storybook). Règles transverses : skill `poc-playbook` et
`POC_PLAYBOOK/02-DS-UI.md`. Contrat commun : `../docs/KOM360_CONTRAT_J1.md`. Ce fichier ne
porte que le spécifique dépôt.

## Préfixe et charte

- Composants **`K*`**, un dossier par composant (`src/components/KButton/`), avec sa story.
- Tokens **`--k-*`** dans `src/tokens/tokens.css`, couche de base dans `base.css`.
- Charte (contrat § 4) : corail foncé `#C2410C` (action), encre `#1F2430`, sarcelle `#0F766E`,
  fond `#FAFAF9`, thème sombre sous `:root[data-theme='dark']` (tokens sémantiques seulement).
- Aplat et texte coloré sont deux tokens (`--k-color-primary` / `--k-color-primary-text`) :
  un aplat porte du blanc, un texte se pose sur le fond. Ne pas les confondre.

## Gardes (`pnpm test`)

- `test/contrast.spec.ts` : contrastes WCAG AA de chaque paire texte/fond rendue, dans les
  deux thèmes, fonds `color-mix` recalculés. **Nouveau texte sur nouveau fond = nouvelle ligne.**
- `test/guards.spec.ts` : repli `var(--k-x, #…)` présent et à jour, pas de hex brut, pas
  d'emoji, props tableau défautées, export, story et **test de montage** par composant.
- `test/ssr.spec.ts` : chaque composant exporté se rend sans `document` (le Web est en SSR).
- `test/k-*.spec.ts` : montage `@vue/test-utils` (happy-dom), comportement réel.

Toute garde neuve est prouvée au rouge une fois (casser la bonne ligne, voir l'échec).

## Régime CI solo

`pnpm verify` dans `.githooks/pre-push` (`git config core.hooksPath .githooks`) ;
`ci-light.yml` = tests unitaires sur PR ; `ci-full.yml` à la demande ; `release-please.yml`
tient la Release PR, **jamais fusionnée sans le go de Denis** ; `storybook.yml` construit
Storybook en artefact (dépôt privé : pas de Pages).

Git : branche, PR au titre conventionnel (il décide du bump), squash.
