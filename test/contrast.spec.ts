import { describe, expect, it } from 'vitest'
import { contrast, hexColor, loadTheme, mix, type Theme } from './support/tokens'

/**
 * CONTRASTES WCAG AA, dans les deux thèmes (contrat J1, § 4).
 *
 * Chaque ligne ci-dessous est une paire texte/fond RÉELLEMENT rendue par un
 * composant : quand un composant pose un nouveau texte sur un nouveau fond, il
 * ajoute sa ligne ici. Seuil 4,5:1 pour le texte courant (WCAG 1.4.3), 3:1 pour
 * les composants d'interface non textuels (WCAG 1.4.11).
 *
 * Charte « Menthe ajustée » : les badges et alertes posent le texte d'état
 * sur le FOND d'état (`--k-<état>-bg`), plus aucun `color-mix` ; l'outil
 * `mix` reste disponible pour un futur fond calculé.
 *
 * Hors de ce test, et assumé : l'or `--k-gold` du « 360 » (logotype, exempté
 * par WCAG 1.4.3 ; sa confination au logo est gardée dans charte.spec.ts).
 */
type Pair = { fg: string, bg: string | { mix: string, percent: number, over: string }, min: number, where: string }

const TEXT = 4.5

const STATES = ['success', 'warning', 'danger', 'info', 'neutral'] as const

const PAIRS: Pair[] = [
  // Page et surfaces
  { fg: '--k-color-text', bg: '--k-color-bg', min: TEXT, where: 'texte de page (base.css)' },
  { fg: '--k-color-text', bg: '--k-color-surface', min: TEXT, where: 'texte sur carte, barre, colonne' },
  { fg: '--k-color-muted', bg: '--k-color-bg', min: TEXT, where: 'texte atténué sur page' },
  { fg: '--k-color-muted', bg: '--k-color-surface', min: TEXT, where: 'libellé du KLoadingState, pied du shell, en-tête de KTable' },
  // Marque
  { fg: '--k-primary-text', bg: '--k-color-bg', min: TEXT, where: 'lien, « Kom » du KWordmark' },
  { fg: '--k-primary-text', bg: '--k-color-surface', min: TEXT, where: 'KButton ghost, coche du KLocaleSwitcher' },
  { fg: '--k-primary-text', bg: '--k-primary-tint', min: TEXT, where: 'KButton accent, KBadge brand et BÊTA, menu actif' },
  { fg: '--k-primary-on', bg: '--k-primary-solid', min: TEXT, where: 'KButton primary' },
  { fg: '--k-primary-on', bg: '--k-primary-hover', min: TEXT, where: 'KButton primary au survol' },
  { fg: '--k-danger-on', bg: '--k-danger-solid', min: TEXT, where: 'KButton danger (arrêt d\'urgence)' },
  // États : badge et titre d'alerte (texte d'état sur fond d'état), corps
  // d'alerte (texte courant sur fond d'état), aplat (bandeau), texte d'état
  // sur page et surface (erreur de champ, KDelta)
  ...STATES.flatMap(s => [
    { fg: `--k-${s}-text`, bg: `--k-${s}-bg`, min: TEXT, where: `KBadge ${s}, titre de KAlert ${s}` },
    { fg: '--k-color-text', bg: `--k-${s}-bg`, min: TEXT, where: `corps de KAlert ${s}` },
    { fg: `--k-${s}-on`, bg: `--k-${s}-solid`, min: TEXT, where: `aplat ${s} (bandeau)` },
    { fg: `--k-${s}-text`, bg: '--k-color-surface', min: TEXT, where: `texte ${s} sur surface` },
    { fg: `--k-${s}-text`, bg: '--k-color-bg', min: TEXT, where: `texte ${s} sur page` },
  ]),
  // Variations (KDelta) sur tuile
  { fg: '--k-chart-up', bg: '--k-color-surface', min: TEXT, where: 'KDelta en hausse' },
  { fg: '--k-chart-down', bg: '--k-color-surface', min: TEXT, where: 'KDelta en baisse' },
  // Alias de la charte 0.2, encore lus par l'App et le site
  { fg: '--k-color-on-primary', bg: '--k-color-primary', min: TEXT, where: 'alias primary' },
  { fg: '--k-color-on-accent', bg: '--k-color-accent', min: TEXT, where: 'alias accent' },
  { fg: '--k-color-beta-text', bg: '--k-color-beta-bg', min: TEXT, where: 'alias BÊTA' },
  { fg: '--k-color-error', bg: '--k-color-surface', min: TEXT, where: 'alias erreur' },
  // Composants non textuels : 3:1 (anneau de focus, bord de champ au focus, courbe)
  // Logos de réseaux (KNetworkIcon, ton de marque) : 3:1, sur fond et surface
  ...['instagram', 'linkedin', 'tiktok', 'youtube', 'x', 'facebook', 'reddit', 'threads', 'bluesky', 'pinterest', 'google', 'mastodon', 'telegram', 'discord', 'slack'].flatMap(n => [
    { fg: `--k-network-${n}`, bg: '--k-color-surface', min: 3, where: `logo ${n} sur surface` },
    { fg: `--k-network-${n}`, bg: '--k-color-bg', min: 3, where: `logo ${n} sur page` },
  ]),
  { fg: '--k-primary-text', bg: '--k-color-bg', min: 3, where: 'anneau de focus' },
  { fg: '--k-chart-series-1', bg: '--k-color-surface', min: 3, where: 'courbe de série (marque)' },
]

const THEMES: Theme[] = ['light', 'dark']

describe.each(THEMES)('contrastes WCAG AA, thème %s', (theme) => {
  const tokens = loadTheme(theme)

  it.each(PAIRS.map(p => [p.where, p] as const))('%s', (_where, pair) => {
    const fg = hexColor(tokens, pair.fg)
    const bg = typeof pair.bg === 'string'
      ? hexColor(tokens, pair.bg)
      : mix(hexColor(tokens, pair.bg.mix), pair.bg.percent, hexColor(tokens, pair.bg.over))
    const ratio = contrast(fg, bg)
    expect(ratio, `${pair.fg} ${fg} sur ${bg} = ${ratio.toFixed(2)}:1, attendu ≥ ${pair.min}`).toBeGreaterThanOrEqual(pair.min)
  })
})

describe('outil de contraste', () => {
  // Valeurs de référence connues : un calcul faux validerait n'importe quelle palette.
  it('noir sur blanc vaut 21:1, blanc sur blanc 1:1', () => {
    expect(contrast('#000000', '#ffffff')).toBeCloseTo(21, 5)
    expect(contrast('#ffffff', '#ffffff')).toBeCloseTo(1, 5)
  })
  it('#767676 sur blanc vaut 4,54:1 (gris AA de référence)', () => {
    expect(contrast('#767676', '#ffffff')).toBeCloseTo(4.54, 2)
  })
  it('le thème sombre surcharge réellement le clair', () => {
    expect(hexColor(loadTheme('dark'), '--k-color-bg')).not.toBe(hexColor(loadTheme('light'), '--k-color-bg'))
  })
})
