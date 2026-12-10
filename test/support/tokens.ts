import { readFileSync } from 'node:fs'
import { join } from 'node:path'

/**
 * Lecture de src/tokens/tokens.css et résolution des valeurs par thème.
 *
 * Le thème clair est le premier bloc `:root { … }` ; le sombre est
 * `:root[data-theme='dark'] { … }`, qui ne surcharge que certains tokens :
 * on résout donc le sombre comme « clair + surcharges », exactement ce que
 * fait la cascade dans le navigateur.
 */
export const TOKENS_PATH = join(import.meta.dirname, '..', '..', 'src', 'tokens', 'tokens.css')

export type Theme = 'light' | 'dark'

function block(css: string, selector: string): string {
  const start = css.indexOf(selector)
  if (start < 0) throw new Error(`bloc introuvable : ${selector}`)
  const open = css.indexOf('{', start)
  const close = css.indexOf('}', open)
  return css.slice(open + 1, close)
}

function declarations(body: string): Map<string, string> {
  const out = new Map<string, string>()
  const withoutComments = body.replace(/\/\*[\s\S]*?\*\//g, '')
  for (const m of withoutComments.matchAll(/(--k-[a-z0-9-]+)\s*:\s*([^;]+);/g)) out.set(m[1]!, m[2]!.trim())
  return out
}

export function loadTheme(theme: Theme, css = readFileSync(TOKENS_PATH, 'utf8')): Map<string, string> {
  const light = declarations(block(css, ':root {'))
  if (theme === 'light') return light
  const dark = declarations(block(css, ":root[data-theme='dark'] {"))
  return new Map([...light, ...dark])
}

/** Résout les alias `var(--k-x)` jusqu'à une valeur littérale. */
export function resolve(tokens: Map<string, string>, name: string, depth = 0): string {
  const raw = tokens.get(name)
  if (raw === undefined) throw new Error(`token inconnu : ${name}`)
  if (depth > 8) throw new Error(`alias circulaire : ${name}`)
  return raw.replace(/var\(\s*(--k-[a-z0-9-]+)\s*\)/g, (_, t: string) => resolve(tokens, t, depth + 1))
}

export function hexColor(tokens: Map<string, string>, name: string): string {
  const v = resolve(tokens, name).trim()
  if (!/^#[0-9a-fA-F]{6}$/.test(v)) throw new Error(`${name} ne se résout pas en couleur #rrggbb : « ${v} »`)
  return v.toLowerCase()
}

type Rgb = [number, number, number]
const toRgb = (hex: string): Rgb => [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16)) as Rgb
const toHex = (rgb: Rgb) => `#${rgb.map(c => Math.round(c).toString(16).padStart(2, '0')).join('')}`

/** `color-mix(in srgb, a p%, b)` : interpolation linéaire des composantes sRGB. */
export function mix(a: string, percentOfA: number, b: string): string {
  const [x, y] = [toRgb(a), toRgb(b)]
  const p = percentOfA / 100
  return toHex([0, 1, 2].map(i => x[i]! * p + y[i]! * (1 - p)) as Rgb)
}

/** Luminance relative et rapport de contraste, formules WCAG 2.x. */
function luminance(hex: string): number {
  const [r, g, b] = toRgb(hex).map((c) => {
    const s = c / 255
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4
  }) as Rgb
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

export function contrast(fg: string, bg: string): number {
  const [a, b] = [luminance(fg), luminance(bg)]
  return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05)
}

/** Teinte TSL (HSL) en degrés, 0 à 360. */
export function hue(hex: string): number {
  const [r, g, b] = toRgb(hex).map(c => c / 255) as Rgb
  const max = Math.max(r, g, b)
  const min = Math.min(r, g, b)
  const d = max - min
  if (d === 0) return 0
  let h: number
  if (max === r) h = ((g - b) / d) % 6
  else if (max === g) h = (b - r) / d + 2
  else h = (r - g) / d + 4
  return (h * 60 + 360) % 360
}

/** Écart angulaire entre deux teintes, 0 à 180. */
export function hueGap(a: number, b: number): number {
  const d = Math.abs(a - b) % 360
  return d > 180 ? 360 - d : d
}
