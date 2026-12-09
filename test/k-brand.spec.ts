import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import KBadge from '../src/components/KBadge/KBadge.vue'
import KWordmark from '../src/components/KWordmark/KWordmark.vue'

describe('KBadge', () => {
  it('la variante beta porte la mention « Bêta » par défaut', () => {
    const w = mount(KBadge, { props: { variant: 'beta' } })
    expect(w.text()).toBe('Bêta')
    expect(w.classes()).toContain('k-badge--beta')
  })

  it('la mention BÊTA se traduit par `label`', () => {
    expect(mount(KBadge, { props: { variant: 'beta', label: 'Beta' } }).text()).toBe('Beta')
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
