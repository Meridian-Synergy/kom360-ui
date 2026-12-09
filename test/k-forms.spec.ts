import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import { h } from 'vue'
import KField from '../src/components/KField/KField.vue'
import KInput from '../src/components/KInput/KInput.vue'
import KSelect from '../src/components/KSelect/KSelect.vue'

describe('KField', () => {
  it('relie libellé, aide et erreur au contrôle par for / aria-describedby', () => {
    const w = mount(KField, {
      props: { label: 'Accroche', hint: '280 caractères', error: 'Trop long' },
      slots: { default: (p: { controlId: string, describedBy: string | undefined }) => h('textarea', { 'id': p.controlId, 'aria-describedby': p.describedBy }) },
    })
    const id = w.find('textarea').attributes('id')!
    expect(w.find('label').attributes('for')).toBe(id)
    const described = w.find('textarea').attributes('aria-describedby')!.split(' ')
    expect(described.map(d => w.find(`#${d}`).text())).toEqual(['280 caractères', 'Trop long'])
    expect(w.find('[role="alert"]').text()).toBe('Trop long')
  })

  it('affiche le marqueur d\'obligation par défaut', () => {
    const w = mount(KField, { props: { label: 'Nom', required: true }, slots: { default: '<input>' } })
    expect(w.find('.k-field__required').text()).toBe('*')
  })
})

describe('KInput', () => {
  it('transmet les attributs natifs à l\'INPUT, pas au conteneur', () => {
    const w = mount(KInput, { props: { label: 'E-mail' }, attrs: { name: 'email', autocomplete: 'email', minlength: '3' } })
    const input = w.find('input')
    expect(input.attributes('name')).toBe('email')
    expect(input.attributes('autocomplete')).toBe('email')
    expect(input.attributes('minlength')).toBe('3')
    expect(w.find('.k-field').attributes('name')).toBeUndefined()
  })

  it('émet la saisie en v-model', async () => {
    const w = mount(KInput, { props: { label: 'Nom' } })
    await w.find('input').setValue('Organisation Exemple')
    expect(w.emitted('update:modelValue')).toEqual([['Organisation Exemple']])
  })

  it('mot de passe : œil par défaut, nom changeant, annonce polie, sans aria-pressed', async () => {
    const w = mount(KInput, { props: { label: 'Clé', type: 'password', revealLabel: 'Afficher', hideRevealLabel: 'Masquer' } })
    const reveal = w.find('button.k-input__reveal')
    expect(reveal.text()).toBe('Afficher')
    expect(reveal.attributes('aria-pressed')).toBeUndefined()
    await reveal.trigger('click')
    expect(w.find('input').attributes('type')).toBe('text')
    expect(reveal.text()).toBe('Masquer')
    expect(w.find('[aria-live="polite"]').exists()).toBe(true)
  })

  it('en erreur : aria-invalid posé', () => {
    const w = mount(KInput, { props: { label: 'Nom', error: 'Obligatoire' } })
    expect(w.find('input').attributes('aria-invalid')).toBe('true')
  })
})

describe('KSelect', () => {
  const options = [{ value: 'assisted', label: 'Assisté' }, { value: 2024, label: '2024' }]

  it('sélectionne l\'option courante dans le HTML rendu (pas seulement après hydratation)', () => {
    const w = mount(KSelect, { props: { label: 'Mode', options, modelValue: '2024', placeholder: 'Choisir' } })
    const opts = w.findAll('option')
    expect(opts.map(o => (o.element as HTMLOptionElement).selected)).toEqual([false, false, true])
  })

  it('émet la valeur choisie et transmet les attributs au select', async () => {
    const w = mount(KSelect, { props: { label: 'Mode', options }, attrs: { name: 'mode' } })
    expect(w.find('select').attributes('name')).toBe('mode')
    await w.find('select').setValue('assisted')
    expect(w.emitted('update:modelValue')).toEqual([['assisted']])
  })

  it('sans options, rend un select vide au lieu de planter', () => {
    expect(mount(KSelect, { props: { label: 'Mode' } }).findAll('option')).toHaveLength(0)
  })
})
