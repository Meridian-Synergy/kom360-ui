import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import KButton from '../src/components/KButton/KButton.vue'

describe('KButton', () => {
  it('rend un <button type="button"> par défaut, avec son libellé', () => {
    const w = mount(KButton, { slots: { default: 'Publier' } })
    expect(w.element.tagName).toBe('BUTTON')
    expect(w.attributes('type')).toBe('button')
    expect(w.text()).toBe('Publier')
    expect(w.classes()).toContain('k-button--primary')
  })

  it('rend un <a> quand href est fourni, sans attribut type', () => {
    const w = mount(KButton, { props: { href: 'https://example.org' } })
    expect(w.element.tagName).toBe('A')
    expect(w.attributes('href')).toBe('https://example.org')
    expect(w.attributes('type')).toBeUndefined()
  })

  it('n\'efface pas les attributs posés par le composant de `as`', () => {
    const Link = { props: { to: { type: String, default: '' } }, template: '<a :href="to"><slot /></a>' }
    const w = mount(KButton, { props: { as: Link, to: '/comptes' }, slots: { default: 'Comptes' } })
    expect(w.element.tagName).toBe('A')
    expect(w.attributes('href')).toBe('/comptes')
    expect(w.attributes('type')).toBeUndefined()
    expect(w.attributes('disabled')).toBeUndefined()
  })

  it('désactive un lien par aria-disabled et lui retire sa cible', () => {
    const w = mount(KButton, { props: { href: '/x', disabled: true } })
    expect(w.attributes('aria-disabled')).toBe('true')
    expect(w.attributes('disabled')).toBeUndefined()
    expect(w.attributes('href')).toBeUndefined()
  })

  it('en chargement : spinner rendu, bouton désactivé, aria-busy', async () => {
    const w = mount(KButton, { props: { loading: true }, slots: { default: 'Envoi' } })
    expect(w.find('.k-spinner').exists()).toBe(true)
    expect(w.attributes('disabled')).toBeDefined()
    expect(w.attributes('aria-busy')).toBe('true')
    // Le libellé reste : la largeur du bouton ne saute pas.
    expect(w.text()).toContain('Envoi')
  })

  it('un bouton désactivé n\'émet pas de clic', async () => {
    const w = mount(KButton, { props: { disabled: true }, attrs: { onClick: () => { throw new Error('clic reçu') } } })
    await w.trigger('click')
    expect(w.attributes('disabled')).toBeDefined()
  })
})
