import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import KAlert from '../src/components/KAlert/KAlert.vue'
import KCard from '../src/components/KCard/KCard.vue'
import KContainer from '../src/components/KContainer/KContainer.vue'
import KEmptyState from '../src/components/KEmptyState/KEmptyState.vue'

describe('KContainer', () => {
  it('rend le rail dans l\'élément demandé', () => {
    const w = mount(KContainer, { props: { width: 'narrow', as: 'section' }, slots: { default: 'Contenu' } })
    expect(w.element.tagName).toBe('SECTION')
    expect(w.classes()).toContain('k-container--narrow')
    expect(w.text()).toBe('Contenu')
  })
})

describe('KCard', () => {
  it('titre au niveau demandé, corps et pied', () => {
    const w = mount(KCard, {
      props: { title: 'Compte Exemple', headingLevel: 2 },
      slots: { default: '<p>Corps</p>', footer: '<button>Ouvrir</button>' },
    })
    expect(w.find('h2').text()).toBe('Compte Exemple')
    expect(w.find('.k-card__body').text()).toBe('Corps')
    expect(w.find('footer button').text()).toBe('Ouvrir')
  })

  it('sans titre ni pied : ni en-tête ni pied vides', () => {
    const w = mount(KCard, { slots: { default: 'x' } })
    expect(w.find('header').exists()).toBe(false)
    expect(w.find('footer').exists()).toBe(false)
  })
})

describe('KCard : champ posé directement dans la carte', () => {
  // happy-dom ne calcule pas la mise en page : la hauteur réelle est mesurée par l'e2e de l'App
  // (Plages horaires) ; ici on garde la règle, qui doit viser les SEULS enfants directs.
  it('un KField enfant direct du corps mesure son contenu (height: auto)', () => {
    const css = readFileSync(resolve(process.cwd(), 'src/components/KCard/KCard.vue'), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '')
    expect(css).toMatch(/\.k-card__body\s*>\s*:slotted\(\.k-field\)\s*\{\s*height:\s*auto;\s*\}/)
  })
})

describe('KAlert', () => {
  it('une erreur est annoncée immédiatement (role=alert), le reste poliment', () => {
    expect(mount(KAlert, { props: { variant: 'error' }, slots: { default: 'Lien expiré' } }).attributes('role')).toBe('alert')
    const info = mount(KAlert, { props: { variant: 'info', title: 'Note' }, slots: { default: 'Session à 9 h' } })
    expect(info.attributes('role')).toBe('status')
    expect(info.find('.k-alert__title').text()).toBe('Note')
    expect(info.find('.k-alert__body').text()).toBe('Session à 9 h')
  })
})

describe('KEmptyState', () => {
  it('icône SVG décorative, titre, description et action', () => {
    const w = mount(KEmptyState, {
      props: { title: 'Aucun compte', description: 'Ajoutez un premier compte.' },
      slots: { action: '<button>Ajouter</button>' },
    })
    expect(w.find('svg').attributes('aria-hidden')).toBe('true')
    expect(w.find('h3').text()).toBe('Aucun compte')
    expect(w.find('.k-empty__description').text()).toBe('Ajoutez un premier compte.')
    expect(w.find('.k-empty__action button').text()).toBe('Ajouter')
  })

  it('n\'est pas un loader : aucun spinner', () => {
    expect(mount(KEmptyState, { props: { title: 'Vide' } }).find('.k-spinner').exists()).toBe(false)
  })
})
