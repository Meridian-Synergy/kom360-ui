import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import KLoadingState from '../src/components/KLoadingState/KLoadingState.vue'
import KSpinner from '../src/components/KSpinner/KSpinner.vue'

/**
 * Règle du PLAYBOOK : jamais de loader texte seul. Le spinner doit être RENDU,
 * pas seulement importé.
 */
describe('KLoadingState', () => {
  it('rend toujours le spinner à côté du libellé', () => {
    const w = mount(KLoadingState, { props: { label: 'Chargement des comptes' } })
    expect(w.find('.k-spinner').exists()).toBe(true)
    expect(w.findAll('.k-spinner__dot')).toHaveLength(12)
    expect(w.text()).toBe('Chargement des comptes')
  })

  it('est une zone d\'état nommée, même libellé masqué', () => {
    const w = mount(KLoadingState, { props: { label: 'Chargement', hideLabel: true } })
    expect(w.attributes('role')).toBe('status')
    expect(w.attributes('aria-label')).toBe('Chargement')
    expect(w.find('.k-loading-state__label--hidden').exists()).toBe(true)
    expect(w.find('.k-spinner').exists()).toBe(true)
  })
})

describe('KSpinner', () => {
  it('est décoratif sans libellé', () => {
    const w = mount(KSpinner, { props: { size: 20 } })
    expect(w.attributes('aria-hidden')).toBe('true')
    expect(w.attributes('role')).toBeUndefined()
    expect(w.attributes('style')).toContain('width: 20px')
  })

  it('est annoncé avec un libellé', () => {
    const w = mount(KSpinner, { props: { label: 'Envoi en cours' } })
    expect(w.attributes('role')).toBe('status')
    expect(w.attributes('aria-label')).toBe('Envoi en cours')
    expect(w.attributes('aria-hidden')).toBeUndefined()
  })
})
