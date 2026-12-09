import { afterEach, describe, expect, it } from 'vitest'
import { mount, type VueWrapper } from '@vue/test-utils'
import KModal from '../src/components/KModal/KModal.vue'
import KTable from '../src/components/KTable/KTable.vue'

let w: VueWrapper | undefined
afterEach(() => { w?.unmount(); w = undefined })

describe('KModal', () => {
  function setup() {
    w = mount(KModal, {
      props: { title: 'Révoquer la clé ?', closeLabel: 'Fermer' },
      slots: { default: '<p>Définitif.</p>', footer: '<button class="ok">Révoquer</button>' },
      attachTo: document.body,
    })
    return w
  }

  it('s\'ouvre en <dialog> modal, nommé par son titre', () => {
    const w = setup()
    const dialog = w.find('dialog').element as HTMLDialogElement
    expect(dialog.open).toBe(true)
    const titleId = w.find('dialog').attributes('aria-labelledby')!
    expect(w.find(`#${titleId}`).text()).toBe('Révoquer la clé ?')
    expect(w.find('.k-modal__footer .ok').exists()).toBe(true)
  })

  it('bouton de fermeture nommé, icône SVG décorative, émet close', async () => {
    const w = setup()
    const btn = w.find('.k-modal__close')
    expect(btn.attributes('aria-label')).toBe('Fermer')
    expect(btn.find('svg').attributes('aria-hidden')).toBe('true')
    await btn.trigger('click')
    expect(w.emitted('close')).toHaveLength(1)
  })

  it('Échap (cancel) émet close sans laisser le navigateur fermer seul', async () => {
    const w = setup()
    const ev = new Event('cancel', { cancelable: true })
    w.find('dialog').element.dispatchEvent(ev)
    expect(ev.defaultPrevented).toBe(true)
    expect(w.emitted('close')).toHaveLength(1)
  })

  it('clic sur le voile ferme, clic dans la carte non', async () => {
    const w = setup()
    await w.find('.k-modal__body').trigger('click')
    expect(w.emitted('close')).toBeUndefined()
    await w.find('dialog').trigger('click')
    expect(w.emitted('close')).toHaveLength(1)
  })

  it('bloque le défilement de la page et le rend au démontage', () => {
    document.documentElement.style.overflow = 'auto'
    const w = setup()
    expect(document.documentElement.style.overflow).toBe('hidden')
    w.unmount()
    expect(document.documentElement.style.overflow).toBe('auto')
  })
})

describe('KTable', () => {
  const columns = [{ key: 'name', label: 'Compte' }, { key: 'actions', label: 'Actions', align: 'end' as const }]
  const rows = [{ id: 1, name: 'Exemple Conseil', actions: 42 }, { id: 2, name: 'Exemple Asso', actions: 0 }]

  it('rend légende, en-têtes de colonne et cellules', () => {
    const w = mount(KTable, { props: { caption: 'Comptes', columns, rows } })
    expect(w.find('caption').text()).toBe('Comptes')
    expect(w.findAll('th').map(t => [t.text(), t.attributes('scope')])).toEqual([['Compte', 'col'], ['Actions', 'col']])
    expect(w.findAll('tbody tr').map(r => r.findAll('td').map(c => c.text()))).toEqual([['Exemple Conseil', '42'], ['Exemple Asso', '0']])
    expect(w.findAll('tbody td')[1]!.classes()).toContain('k-table__cell--end')
  })

  it('cadre défilant focalisable et nommé', () => {
    const scroll = mount(KTable, { props: { caption: 'Comptes', columns, rows } }).find('.k-table__scroll')
    expect(scroll.attributes('tabindex')).toBe('0')
    expect(scroll.attributes('role')).toBe('region')
    expect(scroll.attributes('aria-label')).toBe('Comptes')
  })

  it('slot de cellule personnalisée', () => {
    const w = mount(KTable, {
      props: { caption: 'Comptes', columns, rows },
      slots: { 'cell-name': '<template #cell-name="{ value }"><strong>{{ value }}</strong></template>' },
    })
    expect(w.findAll('tbody strong').map(s => s.text())).toEqual(['Exemple Conseil', 'Exemple Asso'])
  })

  it('vide : une ligne qui couvre toutes les colonnes', () => {
    const w = mount(KTable, { props: { caption: 'Comptes', columns, emptyLabel: 'Aucun compte' } })
    const td = w.find('.k-table__empty')
    expect(td.text()).toBe('Aucun compte')
    expect(td.attributes('colspan')).toBe('2')
  })

  it('chargement : KLoadingState avec spinner, pas de tableau', () => {
    const w = mount(KTable, { props: { caption: 'Comptes', columns, rows, loading: true, loadingLabel: 'Chargement' } })
    expect(w.find('table').exists()).toBe(false)
    expect(w.find('.k-loading-state .k-spinner').exists()).toBe(true)
  })
})
