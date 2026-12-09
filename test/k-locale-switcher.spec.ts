import { afterEach, describe, expect, it } from 'vitest'
import { mount, type VueWrapper } from '@vue/test-utils'
import KLocaleSwitcher from '../src/components/KLocaleSwitcher/KLocaleSwitcher.vue'

const LOCALES = [
  { code: 'fr', name: 'Français', flag: 'fr' },
  { code: 'en', name: 'English', flag: 'gb' },
  { code: 'es', name: 'Español', flag: 'es' },
]

let w: VueWrapper | undefined
afterEach(() => { w?.unmount(); w = undefined })

function setup(modelValue = 'fr') {
  w = mount(KLocaleSwitcher, {
    props: { modelValue, locales: LOCALES, label: 'Langue' },
    attachTo: document.body,
  })
  return w
}

describe('KLocaleSwitcher', () => {
  it('est un DROPDOWN : déclencheur drapeau + nom + chevron, liste fermée, aucun <select>', () => {
    const w = setup('en')
    expect(w.find('select').exists()).toBe(false)
    const trigger = w.find('button.k-locale__trigger')
    expect(trigger.attributes('aria-haspopup')).toBe('listbox')
    expect(trigger.attributes('aria-expanded')).toBe('false')
    expect(trigger.find('.fi.fi-gb').exists()).toBe(true)
    expect(trigger.text()).toBe('English')
    expect(trigger.find('svg').exists()).toBe(true)
    // Fermé, la liste n'est pas dans le DOM : ce n'est pas une liste à plat.
    expect(w.find('[role="listbox"]').exists()).toBe(false)
  })

  it('ouvre la liste des trois langues, la courante sélectionnée', async () => {
    const w = setup('es')
    await w.find('button').trigger('click')
    const options = w.findAll('[role="option"]')
    expect(options.map(o => o.text())).toEqual(['Français', 'English', 'Español'])
    expect(options.map(o => o.attributes('aria-selected'))).toEqual(['false', 'false', 'true'])
    expect(w.find('button').attributes('aria-expanded')).toBe('true')
  })

  it('émet le code choisi et referme', async () => {
    const w = setup('fr')
    await w.find('button').trigger('click')
    await w.findAll('[role="option"]')[1]!.trigger('click')
    expect(w.emitted('update:modelValue')).toEqual([['en']])
    expect(w.find('[role="listbox"]').exists()).toBe(false)
  })

  it('clavier : flèche bas ouvre sur la courante, flèches circulent, Entrée choisit', async () => {
    const w = setup('en')
    await w.find('button').trigger('keydown', { key: 'ArrowDown' })
    await new Promise(r => setTimeout(r))
    expect(document.activeElement?.textContent?.trim()).toBe('English')
    await w.findAll('[role="option"]')[1]!.trigger('keydown', { key: 'ArrowDown' })
    await new Promise(r => setTimeout(r))
    expect(document.activeElement?.textContent?.trim()).toBe('Español')
    await w.findAll('[role="option"]')[2]!.trigger('keydown', { key: 'Enter' })
    expect(w.emitted('update:modelValue')).toEqual([['es']])
    expect(document.activeElement).toBe(w.find('button').element)
  })

  it('Échap et clic extérieur ferment', async () => {
    const w = setup()
    await w.find('button').trigger('click')
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }))
    await w.vm.$nextTick()
    expect(w.find('[role="listbox"]').exists()).toBe(false)

    await w.find('button').trigger('click')
    document.body.dispatchEvent(new MouseEvent('click', { bubbles: true }))
    await w.vm.$nextTick()
    expect(w.find('[role="listbox"]').exists()).toBe(false)
  })

  it('sans `locales`, rend un état vide au lieu de planter', async () => {
    w = mount(KLocaleSwitcher, { props: { modelValue: 'fr' } })
    await w.find('button').trigger('click')
    expect(w.findAll('[role="option"]')).toHaveLength(0)
  })
})
