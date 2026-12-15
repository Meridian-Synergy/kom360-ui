import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import KNetworkIcon from '../src/components/KNetworkIcon/KNetworkIcon.vue'
import KNetworkLabel from '../src/components/KNetworkLabel/KNetworkLabel.vue'
import KSelect from '../src/components/KSelect/KSelect.vue'
import { BRAND_ICON, K_NETWORKS, NETWORK_BRAND, NETWORK_NAME } from '../src/components/KNetworkIcon/networks'
import { hexColor, loadTheme } from './support/tokens'

/** Les paquets de référence (devDependencies) : 16.40.0, et 13.21.0 pour LinkedIn. */
const PACKAGES: Record<string, string> = { '16.40.0': 'simple-icons', '13.21.0': 'simple-icons-13' }
const packageDir = (name: string) => join(import.meta.dirname, '..', 'node_modules', name)

function reference(version: string, slug: string) {
  const dir = packageDir(PACKAGES[version]!)
  const pkg = JSON.parse(readFileSync(join(dir, 'package.json'), 'utf8')) as { version: string }
  expect(pkg.version).toBe(version)
  const svg = readFileSync(join(dir, 'icons', `${slug}.svg`), 'utf8')
  const dataFile = ['data/simple-icons.json', '_data/simple-icons.json'].map(f => join(dir, f)).find(f => { try { readFileSync(f); return true } catch { return false } })!
  const data = JSON.parse(readFileSync(dataFile, 'utf8')) as { icons?: { title: string, hex: string }[] } | { title: string, hex: string }[]
  const icons = Array.isArray(data) ? data : data.icons!
  return {
    path: svg.match(/ d="([^"]+)"/)![1],
    title: svg.match(/<title>([^<]+)<\/title>/)![1],
    hex: `#${icons.find(i => i.title === svg.match(/<title>([^<]+)<\/title>/)![1])!.hex.toLowerCase()}`,
  }
}

describe('KNetworkIcon : logos Simple Icons tels quels', () => {
  it('les seize réseaux de Kom360, chacun avec un logo', () => {
    expect([...K_NETWORKS]).toEqual(['instagram', 'linkedin', 'tiktok', 'youtube', 'x', 'facebook_page', 'facebook_group', 'reddit',
      'threads', 'bluesky', 'pinterest', 'google_business_profile', 'mastodon', 'telegram', 'discord', 'slack'])
    for (const n of K_NETWORKS) expect(BRAND_ICON[NETWORK_BRAND[n]], n).toBeTruthy()
  })

  /** « Jamais déformé » : le tracé et le titre sont ceux du paquet de la version citée. */
  it.each(Object.entries(BRAND_ICON))('%s : tracé et titre identiques au paquet', (brand, icon) => {
    const ref = reference(icon.version, brand)
    expect(icon.title).toBe(ref.title)
    expect(icon.path).toBe(ref.path)
  })

  /** « Jamais recoloré » : la couleur claire est l'hexadécimal officiel ; la sombre, le même ou le texte (blanc). */
  it.each(Object.entries(BRAND_ICON))('%s : couleur officielle, ou blanche sur fond sombre', (brand, icon) => {
    const official = reference(icon.version, brand).hex
    // Telegram : 2,8:1 sur blanc, monochrome (couleur du texte) sur fond clair.
    expect(hexColor(loadTheme('light'), `--k-network-${brand}`)).toBe(brand === 'telegram' ? hexColor(loadTheme('light'), '--k-color-text') : official)
    const dark = hexColor(loadTheme('dark'), `--k-network-${brand}`)
    expect([official, hexColor(loadTheme('dark'), '--k-color-text')]).toContain(dark)
  })

  it.each([...K_NETWORKS])('%s : rendu décoratif, grille 24, ton de marque par défaut', (network) => {
    const w = mount(KNetworkIcon, { props: { network } })
    expect(w.attributes('aria-hidden')).toBe('true')
    expect(w.attributes('viewBox')).toBe('0 0 24 24')
    expect(w.find('path').attributes('d')).toBe(BRAND_ICON[NETWORK_BRAND[network]].path)
    expect(w.classes()).toEqual(expect.arrayContaining([`k-network-icon--${NETWORK_BRAND[network]}`, 'k-network-icon--brand']))
  })

  it('ton monochrome : pas de classe de marque colorée, couleur du texte', () => {
    const w = mount(KNetworkIcon, { props: { network: 'reddit', tone: 'mono' } })
    expect(w.classes()).toContain('k-network-icon--mono')
    expect(w.classes()).not.toContain('k-network-icon--brand')
    expect(w.attributes('fill')).toBe('currentColor')
  })

  it('un réseau inconnu ne rend aucun logo', () => {
    const w = mount(KNetworkIcon, { props: { network: 'myspace' as never } })
    expect(w.find('svg').exists()).toBe(false)
  })
})

/** Règle « jamais un signe seul » : le nom est un TEXTE réel, l'icône décorative. */
describe('KNetworkLabel : logo et nom', () => {
  it.each([...K_NETWORKS])('%s : nom accessible présent, logo décoratif', (network) => {
    const w = mount(KNetworkLabel, { props: { network } })
    expect(w.text()).toBe(NETWORK_NAME[network])
    expect(w.find('svg').attributes('aria-hidden')).toBe('true')
    expect(w.find(`.k-network-icon--${NETWORK_BRAND[network]}`).exists()).toBe(true)
  })

  it('le nom traduit passé par le consommateur gagne', () => {
    expect(mount(KNetworkLabel, { props: { network: 'facebook_group', name: 'Facebook group' } }).text()).toBe('Facebook group')
  })

  it('un nom vide retombe sur le nom par défaut, jamais une icône seule', () => {
    expect(mount(KNetworkLabel, { props: { network: 'x', name: '  ' } }).text()).toBe('X')
  })

  it('le slot remplace le nom', () => {
    const w = mount(KNetworkLabel, { props: { network: 'instagram' }, slots: { default: 'Instagram · exemple.fr' } })
    expect(w.text()).toBe('Instagram · exemple.fr')
  })

  /**
   * Garde de SOURCE (happy-dom ne calcule aucune mise en page ; le rendu a été
   * regardé dans le journal de l'App à 375 px) : `overflow-wrap: anywhere`
   * écrivait le nom lettre par lettre dans une colonne étroite.
   */
  it('le nom ne se coupe jamais lettre à lettre (overflow-wrap: break-word)', () => {
    const style = readFileSync(join(import.meta.dirname, '..', 'src', 'components', 'KNetworkLabel', 'KNetworkLabel.vue'), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '')
    expect(style).toMatch(/\.k-network-label__name \{[^}]*overflow-wrap: break-word/)
    expect(style).not.toContain('anywhere')
  })

  it('page et groupe Facebook : même logo, noms distincts', () => {
    const page = mount(KNetworkLabel, { props: { network: 'facebook_page' } })
    const group = mount(KNetworkLabel, { props: { network: 'facebook_group' } })
    expect(page.find('path').attributes('d')).toBe(group.find('path').attributes('d'))
    expect(page.text()).not.toBe(group.text())
  })
})

describe('KSelect, slot prefix', () => {
  it('rend le repère décoratif devant la valeur et décale le texte', () => {
    const w = mount(KSelect, {
      props: { modelValue: 'x', options: [{ value: 'x', label: 'X' }] },
      slots: { prefix: '<svg class="repere" />' },
    })
    expect(w.find('.k-select__prefix').attributes('aria-hidden')).toBe('true')
    expect(w.find('.k-select__prefix .repere').exists()).toBe(true)
    expect(w.find('.k-select').classes()).toContain('k-select--prefixed')
  })

  it('sans slot, ni repère ni décalage', () => {
    const w = mount(KSelect, { props: { options: [{ value: 'x', label: 'X' }] } })
    expect(w.find('.k-select__prefix').exists()).toBe(false)
    expect(w.find('.k-select').classes()).not.toContain('k-select--prefixed')
  })
})
