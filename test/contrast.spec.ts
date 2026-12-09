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
 * Les fonds teintés (`color-mix`) des badges et alertes sont recalculés comme
 * le navigateur les calcule : un texte d'état qui tient sur blanc peut tomber
 * sous le seuil sur sa propre teinte.
 */
type Pair = { fg: string, bg: string | { mix: string, percent: number, over: string }, min: number, where: string }

const TEXT = 4.5

const PAIRS: Pair[] = [
  // Page et surfaces
  { fg: '--k-color-text', bg: '--k-color-bg', min: TEXT, where: 'texte de page (base.css)' },
  { fg: '--k-color-text', bg: '--k-color-surface', min: TEXT, where: 'texte sur carte, barre, colonne' },
  { fg: '--k-color-muted', bg: '--k-color-bg', min: TEXT, where: 'texte secondaire sur page' },
  { fg: '--k-color-muted', bg: '--k-color-surface', min: TEXT, where: 'libellé du KLoadingState, pied du shell' },
  { fg: '--k-color-primary-text', bg: '--k-color-bg', min: TEXT, where: 'lien, « 360 » du KWordmark' },
  { fg: '--k-color-primary-text', bg: '--k-color-surface', min: TEXT, where: 'KButton ghost, coche du KLocaleSwitcher' },
  { fg: '--k-color-accent', bg: '--k-color-bg', min: TEXT, where: 'texte sarcelle sur page' },
  { fg: '--k-color-accent', bg: '--k-color-surface', min: TEXT, where: 'texte sarcelle sur surface' },
  // Aplats de boutons
  { fg: '--k-color-on-primary', bg: '--k-color-primary', min: TEXT, where: 'KButton primary' },
  { fg: '--k-color-on-primary', bg: '--k-color-primary-hover', min: TEXT, where: 'KButton primary au survol' },
  { fg: '--k-color-on-accent', bg: '--k-color-accent', min: TEXT, where: 'KButton accent' },
  { fg: '--k-color-on-danger', bg: '--k-color-danger', min: TEXT, where: 'KButton danger' },
  // États en texte (erreur de champ, titres d'alerte)
  ...(['success', 'warning', 'error', 'info'] as const).flatMap(s => [
    { fg: `--k-color-${s}`, bg: '--k-color-surface', min: TEXT, where: `texte ${s} sur surface` },
    { fg: `--k-color-${s}`, bg: '--k-color-bg', min: TEXT, where: `texte ${s} sur page` },
  ]),
  // Badges : texte de la teinte sur 8 % de la teinte mêlée à la surface
  ...(['muted', 'primary-text', 'accent', 'success', 'warning', 'error', 'info'] as const).map(h => ({
    fg: `--k-color-${h}`,
    bg: { mix: `--k-color-${h}`, percent: 8, over: '--k-color-surface' },
    min: TEXT,
    where: `KBadge (teinte ${h})`,
  })),
  { fg: '--k-color-beta-text', bg: '--k-color-beta-bg', min: TEXT, where: 'KBadge BÊTA' },
  // Alertes : texte courant sur 8 % de la teinte d'état
  ...(['success', 'warning', 'error', 'info'] as const).map(s => ({
    fg: '--k-color-text',
    bg: { mix: `--k-color-${s}`, percent: 8, over: '--k-color-surface' },
    min: TEXT,
    where: `KAlert ${s}`,
  })),
  // Anneau de focus : composant non textuel, 3:1 sur la page et sur la surface
  { fg: '--k-color-primary-text', bg: '--k-color-bg', min: 3, where: 'anneau de focus' },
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
