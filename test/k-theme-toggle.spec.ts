import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import KThemeToggle from '../src/components/KThemeToggle/KThemeToggle.vue'

describe('KThemeToggle', () => {
  it('annonce l\'ACTION, pas l\'état', () => {
    const w = mount(KThemeToggle, { props: { modelValue: 'light', darkLabel: 'Passer en thème sombre', lightLabel: 'Passer en thème clair' } })
    expect(w.attributes('aria-label')).toBe('Passer en thème sombre')
  })

  it('émet le thème opposé au clic, sans toucher au document', async () => {
    document.documentElement.removeAttribute('data-theme')
    const w = mount(KThemeToggle, { props: { modelValue: 'dark' } })
    await w.trigger('click')
    expect(w.emitted('update:modelValue')).toEqual([['light']])
    expect(document.documentElement.getAttribute('data-theme')).toBeNull()
  })

  it('icône SVG décorative', () => {
    const w = mount(KThemeToggle)
    expect(w.find('svg').attributes('aria-hidden')).toBe('true')
  })
})
