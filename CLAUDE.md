# CLAUDE.md : kom360-ui

Design system Kom360 (Vue 3 + Storybook). Règles transverses : skill `poc-playbook` et
`POC_PLAYBOOK/02-DS-UI.md`. Contrat commun : `../docs/KOM360_CONTRAT_J1.md`. Ce fichier ne
porte que le spécifique dépôt.

## Préfixe et charte

- Composants **`K*`**, un dossier par composant (`src/components/KButton/`), avec sa story.
- Tokens **`--k-*`** dans `src/tokens/tokens.css`, couche de base dans `base.css`.
- Charte **« Menthe ajustée »** (décision de Denis, 2026-12-10), story `Fondations/Charte` :
  marque `--k-primary-*` (clair `#0B766F`, sombre `#5EEAD4` sur marine `#10192C`), états
  `--k-success-*`, `--k-warning-*`, `--k-danger-*`, `--k-info-*`, `--k-neutral-*`
  (`-text`, `-bg`, `-solid`, `-on`), or `--k-gold` réservé au logo. Thème sombre sous
  `:root[data-theme='dark']`.
- Quatre règles gardées par `test/charte.spec.ts` et `test/k-brand.spec.ts` : deux verts
  à 25° au moins (marque/succès) ; un bouton porte la marque, jamais un état (sauf `danger`) ;
  jamais la couleur seule (icône + libellé pour un état, flèche + signe pour `KDelta`) ;
  séries de graphique en marque, variations seules en état.
- Les anciens `--k-color-primary`, `-accent`, `-error`, `-beta-*`… sont des **alias** vers les
  nouvelles familles (liste dans `charte.spec.ts`) : ne jamais leur rendre une valeur propre.
- Polices embarquées (`src/fonts/*.woff2`, licences OFL jointes, `fonts.css` importé par
  `base.css`) : Barlow, Barlow Condensed (`.k-caps`, BÊTA), Space Mono (`.k-num`, chiffres).
  Jamais de Google Fonts à l'exécution.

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
