import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import { loadTheme, resolve } from './support/tokens'

/**
 * Gardes structurelles sur les sources du DS.
 *
 * Chacune encode une règle qui a coûté un défaut réel ailleurs (wp360, FDC,
 * machinery360) et qu'une relecture humaine oublie à coup sûr. Elles ne
 * prouvent rien du RENDU : c'est le rôle des tests de montage (`k-*.spec.ts`),
 * dont la présence est elle-même gardée plus bas.
 */
const ROOT = join(import.meta.dirname, '..')
const COMPONENTS_DIR = join(ROOT, 'src', 'components')

const componentDirs = () => readdirSync(COMPONENTS_DIR, { withFileTypes: true })
  .filter(e => e.isDirectory()).map(e => e.name)

function componentFiles() {
  return componentDirs()
    .map(name => ({ name, path: join(COMPONENTS_DIR, name, `${name}.vue`) }))
    .filter(({ path }) => existsSync(path))
    .map(({ name, path }) => ({ name, source: readFileSync(path, 'utf8') }))
}

/**
 * Retire les commentaires avant toute recherche : un commentaire qui CITE le
 * motif cherché ferait passer (ou échouer) la garde sur de la prose.
 */
function withoutComments(source: string): string {
  return source
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/(^|[^:])\/\/.*$/gm, '$1')
}

describe('tokens', () => {
  /**
   * Un consommateur n'est pas obligé d'importer tokens.css. Sans repli
   * littéral, la propriété ne vaut rien et le composant s'affiche invisible
   * (texte noir sur marine, vécu wp360).
   */
  it('chaque var(--k-*) d\'un composant porte un repli littéral', () => {
    const offenders: string[] = []
    for (const { name, source } of componentFiles()) {
      const code = withoutComments(source)
      // Les propriétés DÉFINIES dans le fichier même sont de la plomberie locale.
      const local = new Set([...code.matchAll(/(--k-[a-z0-9-]+)\s*:/g)].map(m => m[1]))
      for (const m of code.matchAll(/var\(\s*(--k-[a-z0-9-]+)\s*([,)])/g)) {
        if (m[2] === ')' && !local.has(m[1])) offenders.push(`${name}: var(${m[1]}) sans repli`)
      }
    }
    expect(offenders).toEqual([])
  })

  /**
   * Un repli PRÉSENT peut être PÉRIMÉ : au changement de charte, le composant
   * reste juste chez qui importe les tokens et faux chez qui ne les importe
   * pas, c'est-à-dire précisément le cas que le repli couvre.
   */
  it('chaque repli de couleur égale la valeur du token en thème clair', () => {
    const tokens = loadTheme('light')
    const shipped = [
      ...componentFiles(),
      { name: 'tokens/base.css', source: readFileSync(join(ROOT, 'src', 'tokens', 'base.css'), 'utf8') },
    ]
    const hexes = (v: string) => (v.match(/#[0-9a-fA-F]{6}\b/g) ?? []).map(h => h.toLowerCase())
    const offenders: string[] = []
    let checked = 0
    for (const { name, source } of shipped) {
      for (const m of withoutComments(source).matchAll(/var\(\s*(--k-[a-z0-9-]+)\s*,([^)]*)\)/g)) {
        if (!tokens.has(m[1]!)) continue
        const expected = hexes(resolve(tokens, m[1]!))
        const got = hexes(m[2]!)
        if (!expected.length || !got.length) continue
        checked++
        if (got.join() !== expected.join()) offenders.push(`${name}: var(${m[1]}, ${got.join(' ')}) alors que le token vaut ${expected.join(' ')}`)
      }
    }
    // Contrôle positif : une garde qui ne compare rien est verte pour rien.
    expect(checked).toBeGreaterThan(30)
    expect(offenders).toEqual([])
  })

  it('aucune couleur hexadécimale brute hors d\'un repli de var()', () => {
    const offenders: string[] = []
    for (const { name, source } of componentFiles()) {
      const style = withoutComments(source.slice(source.indexOf('<style')))
      const bare = style.replace(/var\([^()]*(\([^()]*\)[^()]*)*\)/g, '')
      for (const m of bare.matchAll(/#[0-9a-fA-F]{3,8}\b/g)) offenders.push(`${name}: ${m[0]}`)
    }
    expect(offenders).toEqual([])
  })
})

describe('icônes', () => {
  /**
   * Ni emoji ni glyphe détourné (✓ ✕ → ★) : rendu variable selon l'OS, hors
   * charte, et vocalisé par les lecteurs d'écran. Les icônes sont des SVG
   * `aria-hidden`. `Extended_Pictographic` seul rate ✓ et ✕ (Dingbats) et les
   * flèches : les plages ci-dessous font partie de la garde.
   */
  const ICON_GLYPH = /[\p{Extended_Pictographic}←-⇿✀-➿⬀-⯿]/u
  it('aucun emoji ni glyphe détourné dans le rendu', () => {
    const offenders = componentFiles()
      .filter(({ source }) => ICON_GLYPH.test(withoutComments(source)))
      .map(({ name }) => name)
    expect(offenders).toEqual([])
  })
})

describe('props', () => {
  /**
   * Une prop tableau/objet oubliée doit dégrader en état vide, jamais planter
   * le rendu (vécu FDC 2026-07-14 : 500 en production sur `props.locales.find`).
   */
  it('les props tableau et objet optionnelles ont un défaut', () => {
    const offenders: string[] = []
    for (const { name, source } of componentFiles()) {
      const props = source.match(/defineProps<\{([\s\S]*?)\}>\(\)/)
      if (!props) continue
      for (const line of props[1]!.split('\n')) {
        const d = line.match(/^\s*(\w+)\?:\s*(.+?)\s*$/)
        if (!d) continue
        const [, prop, type] = d
        if (!/\[\]|^Array<|^Record<|^\{/.test(type!)) continue
        if (!new RegExp(`${prop}\\s*:\\s*\\(\\s*\\)\\s*=>`).test(source)) offenders.push(`${name}.${prop}`)
      }
    }
    expect(offenders).toEqual([])
  })
})

describe('arborescence et livraison', () => {
  it('chaque dossier de composant porte son SFC, préfixé K', () => {
    const bad = componentDirs().filter(n => !/^K[A-Z]/.test(n) || !existsSync(join(COMPONENTS_DIR, n, `${n}.vue`)))
    expect(bad).toEqual([])
  })

  it('src/index.ts exporte chaque composant', () => {
    const index = readFileSync(join(ROOT, 'src', 'index.ts'), 'utf8')
    const missing = componentDirs().filter(n => !index.includes(`export { default as ${n} } from './components/${n}/${n}.vue'`))
    expect(missing).toEqual([])
  })

  it('chaque composant a sa story', () => {
    const missing = componentDirs().filter(n => !existsSync(join(COMPONENTS_DIR, n, `${n}.stories.ts`)))
    expect(missing).toEqual([])
  })

  /**
   * « Un garde de source ne prouve rien du rendu » : chaque composant doit être
   * MONTÉ par au moins un test (`mount(KX…`), pas seulement lu.
   */
  it('chaque composant est monté par un test', () => {
    const tests = readdirSync(join(ROOT, 'test'))
      .filter(f => f.endsWith('.spec.ts') && f !== 'guards.spec.ts')
      .map(f => withoutComments(readFileSync(join(ROOT, 'test', f), 'utf8')))
      .join('\n')
    const missing = componentDirs().filter(n => !new RegExp(`mount\\(\\s*${n}\\b`).test(tests))
    expect(missing).toEqual([])
  })

  it('package.json expose le point d\'entrée et les couches CSS', () => {
    const pkg = JSON.parse(readFileSync(join(ROOT, 'package.json'), 'utf8'))
    expect(pkg.name).toBe('kom360-ui')
    expect(pkg.exports['.']).toBe('./src/index.ts')
    expect(pkg.exports['./tokens/*']).toBe('./src/tokens/*')
    for (const f of ['tokens.css', 'base.css']) expect(existsSync(join(ROOT, 'src', 'tokens', f))).toBe(true)
  })
})
