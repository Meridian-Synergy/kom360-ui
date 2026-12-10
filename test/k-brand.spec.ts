import { afterEach, describe, expect, it, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import KAlert from '../src/components/KAlert/KAlert.vue'
import KBadge from '../src/components/KBadge/KBadge.vue'
import KDelta from '../src/components/KDelta/KDelta.vue'
import KStatusIcon from '../src/components/KStatusIcon/KStatusIcon.vue'
import KWordmark from '../src/components/KWordmark/KWordmark.vue'

const STATES = ['success', 'warning', 'danger', 'info', 'neutral'] as const

/**
 * Charte, règle 3 : jamais la couleur seule. Vérifié au MONTAGE, pas dans la
 * source : une icône déclarée mais jamais rendue passerait une garde textuelle.
 */
describe('KStatusIcon', () => {
  it('une forme différente par état, décorative', () => {
    const shapes = STATES.map((status) => {
      const w = mount(KStatusIcon, { props: { status } })
      expect(w.attributes('aria-hidden')).toBe('true')
      return w.findAll('path').map(p => p.attributes('d')).join('|')
    })
    expect(new Set(shapes).size).toBe(STATES.length)
    expect(shapes.every(d => d.length > 0)).toBe(true)
  })
})

describe('KBadge, règle 3', () => {
  afterEach(() => vi.restoreAllMocks())

  it.each(STATES)('le badge %s rend son icône et son libellé', (variant) => {
    const w = mount(KBadge, { props: { variant, label: 'Libellé' } })
    expect(w.find('svg.k-status-icon').exists(), 'icône absente').toBe(true)
    expect(w.find(`.k-status-icon--${variant}`).exists()).toBe(true)
    expect(w.text()).toBe('Libellé')
  })

  it('un badge d\'état sans libellé est refusé : rien n\'est rendu, la console avertit', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    const w = mount(KBadge, { props: { variant: 'success' } })
    expect(w.find('.k-badge').exists()).toBe(false)
    expect(warn).toHaveBeenCalledWith(expect.stringContaining('règle 3'))
  })

  it('l\'alias déprécié error rend le badge danger, avec sa croix', () => {
    const w = mount(KBadge, { props: { variant: 'error', label: 'Coupé' } })
    expect(w.classes()).toContain('k-badge--danger')
    expect(w.find('.k-status-icon--danger').exists()).toBe(true)
  })

  it('brand et BÊTA ne portent pas d\'état, donc pas d\'icône d\'état', () => {
    expect(mount(KBadge, { props: { variant: 'brand', label: 'Pilote' } }).find('svg').exists()).toBe(false)
    expect(mount(KBadge, { props: { variant: 'primary', label: 'Pilote' } }).classes()).toContain('k-badge--brand')
    expect(mount(KBadge, { props: { variant: 'beta' } }).find('svg').exists()).toBe(false)
  })
})

describe('KAlert, règle 3', () => {
  it.each(['info', 'success', 'warning', 'danger'] as const)('l\'alerte %s rend son icône', (variant) => {
    const w = mount(KAlert, { props: { variant, title: 'Titre' }, slots: { default: 'Corps' } })
    expect(w.find(`.k-status-icon--${variant}`).exists()).toBe(true)
  })
  it('l\'alias error devient danger, annoncé tout de suite', () => {
    const w = mount(KAlert, { props: { variant: 'error' }, slots: { default: 'x' } })
    expect(w.classes()).toContain('k-alert--danger')
    expect(w.attributes('role')).toBe('alert')
  })
})

describe('KDelta, règle 3 : flèche et signe', () => {
  const arrow = (w: ReturnType<typeof mount>) => w.find('.k-delta__arrow path').attributes('d')

  it('hausse : triangle haut et « +38 », couleur favorable', () => {
    const w = mount(KDelta, { props: { value: 38 } })
    expect(w.text()).toBe('+38')
    expect(arrow(w)).toBe('M5 1.5l4 7H1z')
    expect(w.classes()).toEqual(expect.arrayContaining(['k-delta--up', 'k-delta--good']))
  })

  it('baisse : triangle bas et signe moins typographique « −4 »', () => {
    const w = mount(KDelta, { props: { value: -4 } })
    expect(w.text()).toBe('\u22124')
    expect(arrow(w)).toBe('M5 8.5l4-7H1z')
    expect(w.classes()).toEqual(expect.arrayContaining(['k-delta--down', 'k-delta--bad']))
  })

  it('stable : signe égal et « 0 », neutre', () => {
    const w = mount(KDelta, { props: { value: 0 } })
    expect(w.text()).toBe('0')
    expect(w.findAll('.k-delta__arrow path')).toHaveLength(1)
    expect(w.classes()).toContain('k-delta--neutral')
  })

  it('goodWhen="down" : la flèche suit la valeur, la couleur suit le sens', () => {
    const w = mount(KDelta, { props: { value: -12, unit: ' %', goodWhen: 'down' } })
    expect(w.text()).toBe('\u221212 %')
    expect(w.classes()).toEqual(expect.arrayContaining(['k-delta--down', 'k-delta--good']))
  })
})

describe('KBadge', () => {
  it('la variante beta porte la mention « Bêta » par défaut', () => {
    const w = mount(KBadge, { props: { variant: 'beta' } })
    expect(w.text()).toBe('Bêta')
    expect(w.classes()).toContain('k-badge--beta')
  })

  it('la mention BÊTA se traduit par `label`', () => {
    expect(mount(KBadge, { props: { variant: 'beta', label: 'Beta' } }).text()).toBe('Beta')
  })

  it('la mention BÊTA est en capitales condensées (classe dédiée)', () => {
    expect(mount(KBadge, { props: { variant: 'beta' } }).classes()).toContain('k-badge--beta')
  })

  it('rend le libellé ou le slot', () => {
    expect(mount(KBadge, { props: { label: 'Actif', variant: 'success' } }).text()).toBe('Actif')
    expect(mount(KBadge, { slots: { default: 'Pilote' } }).text()).toBe('Pilote')
  })
})

describe('KWordmark', () => {
  it('écrit « Kom360 » d\'un seul mot, K majuscule', () => {
    const w = mount(KWordmark)
    expect(w.text()).toBe('Kom360')
    expect(w.find('.k-wordmark__num').text()).toBe('360')
  })

  it('se rend dans l\'élément demandé', () => {
    const w = mount(KWordmark, { props: { as: 'a', size: 'lg' }, attrs: { href: '/' } })
    expect(w.element.tagName).toBe('A')
    expect(w.attributes('href')).toBe('/')
    expect(w.classes()).toContain('k-wordmark--lg')
  })
})
