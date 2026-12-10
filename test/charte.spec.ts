import { readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import KButton from '../src/components/KButton/KButton.vue'
import { hexColor, hue, hueGap, loadTheme, type Theme } from './support/tokens'

/**
 * Charte « Menthe ajustée » (décision de Denis, 2026-12-10) : les règles 1, 2
 * et 4 vérifiées sur les jetons et les sources. La règle 3 (icône et libellé,
 * flèche et signe) est vérifiée au MONTAGE dans k-brand.spec.ts.
 */
const ROOT = join(import.meta.dirname, '..')
const THEMES: Theme[] = ['light', 'dark']
const STATES = ['success', 'warning', 'danger', 'info', 'neutral'] as const

const withoutComments = (s: string) => s
  .replace(/<!--[\s\S]*?-->/g, '')
  .replace(/\/\*[\s\S]*?\*\//g, '')
  .replace(/(^|[^:])\/\/.*$/gm, '$1')

describe('outil de teinte', () => {
  // Valeurs de référence : un calcul faux validerait n'importe quelle paire.
  it('rouge 0°, vert 120°, bleu 240°, et l\'écart passe par 0°', () => {
    expect(hue('#ff0000')).toBeCloseTo(0, 5)
    expect(hue('#00ff00')).toBeCloseTo(120, 5)
    expect(hue('#0000ff')).toBeCloseTo(240, 5)
    expect(hueGap(350, 10)).toBe(20)
  })
})

describe.each(THEMES)('règle 1 : deux verts écartés, thème %s', (theme) => {
  const t = loadTheme(theme)
  it.each([
    ['--k-primary-solid', '--k-success-solid'],
    ['--k-primary-text', '--k-success-text'],
    ['--k-primary-solid', '--k-success-text'],
  ])('%s et %s : au moins 25° de teinte', (a, b) => {
    const gap = hueGap(hue(hexColor(t, a)), hue(hexColor(t, b)))
    expect(gap, `${a} ${hexColor(t, a)} / ${b} ${hexColor(t, b)} : ${gap.toFixed(1)}°`).toBeGreaterThanOrEqual(25)
  })
})

describe('règle 2 : rôles séparés', () => {
  it.each(THEMES)('chaque famille d\'état existe en entier (thème %s)', (theme) => {
    const t = loadTheme(theme)
    for (const s of STATES) for (const part of ['text', 'bg', 'solid', 'on']) expect(() => hexColor(t, `--k-${s}-${part}`)).not.toThrow()
    for (const part of ['solid', 'hover', 'on', 'text', 'tint']) expect(() => hexColor(t, `--k-primary-${part}`)).not.toThrow()
  })

  it.each(THEMES)('aucune couleur de marque n\'est une couleur d\'état (thème %s)', (theme) => {
    const t = loadTheme(theme)
    const brand = ['solid', 'hover', 'text', 'tint'].map(p => hexColor(t, `--k-primary-${p}`))
    const states = STATES.flatMap(s => ['text', 'bg', 'solid'].map(p => hexColor(t, `--k-${s}-${p}`)))
    expect(brand.filter(c => states.includes(c))).toEqual([])
  })

  it('KButton ne déclare aucune variante d\'état, sauf danger', () => {
    const src = withoutComments(readFileSync(join(ROOT, 'src/components/KButton/KButton.vue'), 'utf8'))
    const union = src.match(/variant\?:\s*([^\n]+)/)![1]!
    const variants = [...union.matchAll(/'([a-z]+)'/g)].map(m => m[1])
    expect(variants).toContain('danger')
    expect(variants.filter(v => ['success', 'warning', 'info', 'error', 'neutral'].includes(v!))).toEqual([])
    // Aucun jeton d'état autre que danger dans le style du bouton.
    expect(src.match(/--k-(success|warning|info|neutral)-/g)).toBeNull()
  })

  describe('KButton refuse une variante d\'état passée à l\'exécution', () => {
    afterEach(() => vi.restoreAllMocks())
    it('retombe sur secondary et avertit', () => {
      const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
      const w = mount(KButton, { props: { variant: 'success' as never }, slots: { default: 'OK' } })
      expect(w.classes()).toContain('k-button--secondary')
      expect(w.classes()).not.toContain('k-button--success')
      expect(warn).toHaveBeenCalledWith(expect.stringContaining('règle 2'))
    })
  })
})

describe('règle 4 : graphiques neutres', () => {
  it.each(THEMES)('les séries sont en marque ou en neutre, jamais en état (thème %s)', (theme) => {
    const t = loadTheme(theme)
    const states = STATES.filter(s => s !== 'neutral').flatMap(s => ['text', 'bg', 'solid'].map(p => hexColor(t, `--k-${s}-${p}`)))
    expect(hexColor(t, '--k-chart-series-1')).toBe(hexColor(t, '--k-primary-solid'))
    expect(states).not.toContain(hexColor(t, '--k-chart-series-2'))
  })
  it.each(THEMES)('les variations sont en état (thème %s)', (theme) => {
    const t = loadTheme(theme)
    expect(hexColor(t, '--k-chart-up')).toBe(hexColor(t, '--k-success-text'))
    expect(hexColor(t, '--k-chart-down')).toBe(hexColor(t, '--k-danger-text'))
  })
})

describe('or : logo et détail seulement', () => {
  it('seul KWordmark lit --k-gold', () => {
    const dir = join(ROOT, 'src/components')
    const users = readdirSync(dir).filter(n =>
      /--k-gold\b/.test(withoutComments(readFileSync(join(dir, n, `${n}.vue`), 'utf8'))))
    expect(users).toEqual(['KWordmark'])
  })
})

describe('alias de la charte 0.2', () => {
  /**
   * Jetons lus par kom360-app et kom360-web au 2026-12-10 : ils doivent
   * continuer d'exister, et pointer vers la nouvelle famille (pas une valeur
   * propre, qui dériverait en silence).
   */
  const ALIASES: Record<string, string> = {
    '--k-color-primary': '--k-primary-solid',
    '--k-color-primary-hover': '--k-primary-hover',
    '--k-color-on-primary': '--k-primary-on',
    '--k-color-primary-text': '--k-primary-text',
    '--k-color-accent': '--k-primary-solid',
    '--k-color-on-accent': '--k-primary-on',
    '--k-color-danger': '--k-danger-solid',
    '--k-color-on-danger': '--k-danger-on',
    '--k-color-success': '--k-success-text',
    '--k-color-warning': '--k-warning-text',
    '--k-color-error': '--k-danger-text',
    '--k-color-info': '--k-info-text',
    '--k-color-beta-bg': '--k-primary-tint',
    '--k-color-beta-text': '--k-primary-text',
  }
  it.each(Object.entries(ALIASES))('%s → %s', (alias, target) => {
    const t = loadTheme('light')
    expect(t.get(alias)).toBe(`var(${target})`)
  })
})
