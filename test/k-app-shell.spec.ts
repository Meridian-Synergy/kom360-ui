import { afterEach, describe, expect, it } from 'vitest'
import { mount, type VueWrapper } from '@vue/test-utils'
import KAppShell from '../src/components/KAppShell/KAppShell.vue'

let w: VueWrapper | undefined
afterEach(() => { w?.unmount(); w = undefined })

function setup(open = false) {
  w = mount(KAppShell, {
    // Contrôlé comme un vrai `v-model:open` : le parent répercute l'émission.
    props: { 'open': open, 'onUpdate:open': (v: boolean) => w!.setProps({ open: v }), 'menuLabel': 'Ouvrir le menu', 'closeLabel': 'Fermer le menu', 'navLabel': 'Navigation principale' },
    slots: {
      brand: '<span class="brand">Kom360</span>',
      nav: `<template #nav="{ close }"><a href="#" class="item" @click.prevent="close()">Comptes</a></template>`,
      'side-footer': '<a href="#">Mon compte</a>',
      bar: '<button class="tool">Thème</button>',
      default: '<h1>Tableau de bord</h1>',
    },
    attachTo: document.body,
  })
  return w
}

describe('KAppShell (gabarit en L)', () => {
  it('la colonne porte la marque en tête ; la barre est DANS la zone de contenu', () => {
    const w = setup()
    const side = w.find('.k-shell__side')
    const content = w.find('.k-shell__content')
    // L, pas T : la barre n'est pas une sœur pleine largeur de la colonne.
    expect(content.find('header.k-shell__bar').exists()).toBe(true)
    expect(side.find('header').exists()).toBe(false)
    expect(w.find('.k-shell__body > header').exists()).toBe(false)
    expect(side.element.firstElementChild?.classList.contains('k-shell__brand')).toBe(true)
    expect(side.find('.k-shell__brand .brand').text()).toBe('Kom360')
    expect(content.find('main').text()).toBe('Tableau de bord')
    expect(content.find('.k-shell__bar-tools .tool').exists()).toBe(true)
  })

  it('une SEULE colonne de navigation (bureau et tiroir)', () => {
    const w = setup()
    expect(w.findAll('.k-shell__side')).toHaveLength(1)
    expect(w.findAll('nav')).toHaveLength(1)
    expect(w.find('nav').attributes('aria-label')).toBe('Navigation principale')
  })

  it('le hamburger pilote le tiroir et annonce son état', async () => {
    const w = setup()
    const burger = w.find('.k-shell__burger')
    expect(burger.attributes('aria-label')).toBe('Ouvrir le menu')
    expect(burger.attributes('aria-expanded')).toBe('false')
    expect(burger.attributes('aria-controls')).toBe(w.find('.k-shell__side').attributes('id'))
    await burger.trigger('click')
    expect(w.emitted('update:open')).toEqual([[true]])
  })

  it('ouvert : voile de fermeture, Échap ferme, un choix de navigation ferme', async () => {
    const w = setup(true)
    expect(w.find('.k-shell__side').classes()).toContain('k-shell__side--open')

    await w.find('.k-shell__scrim').trigger('click')
    expect(w.emitted('update:open')?.at(-1)).toEqual([false])

    await w.setProps({ open: true })
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }))
    expect(w.emitted('update:open')?.at(-1)).toEqual([false])

    await w.setProps({ open: true })
    await w.find('.item').trigger('click')
    expect(w.emitted('update:open')).toHaveLength(3)
    expect(w.emitted('update:open')?.at(-1)).toEqual([false])
  })

  it('fermé : pas de voile dans le DOM', () => {
    expect(setup(false).find('.k-shell__scrim').exists()).toBe(false)
  })
})
