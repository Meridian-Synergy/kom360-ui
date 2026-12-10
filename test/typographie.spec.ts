import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import KTable from '../src/components/KTable/KTable.vue'

/**
 * Police à chasse fixe (Space Mono) : réservée aux CHIFFRES.
 *
 * Vécu 2026-12-10 (mesuré dans le navigateur, styles calculés) : la classe
 * d'alignement `.k-table__cell--end` portait aussi Space Mono et s'appliquait au
 * `th` comme au `td` ; elle battait `th` (spécificité) et le bouton « Lever la
 * pause » l'héritait par `font-family: inherit`. Résultat : en-têtes « ACTIONS »,
 * « VUES » et boutons en chasse fixe.
 *
 * happy-dom ne calcule pas les styles des SFC : la cascade réelle est vérifiée à
 * travers l'App (e2e, style calculé). Ici, la source et les classes posées.
 */
const ROOT = join(import.meta.dirname, '..')

/** Règles CSS du bloc <style> d'un SFC, commentaires RETIRÉS (ils citent le code cherché). */
function rules(file: string): { selector: string, body: string }[] {
  const src = readFileSync(join(ROOT, file), 'utf8')
  const style = src.slice(src.indexOf('<style'), src.indexOf('</style>')).replace(/^<style[^>]*>/, '')
  const css = style.replace(/\/\*[\s\S]*?\*\//g, '')
  return [...css.matchAll(/([^{}]+)\{([^{}]*)\}/g)].map(m => ({ selector: m[1]!.trim(), body: m[2]! }))
}

describe('Space Mono : jamais sur un en-tête ni un bouton', () => {
  it('KTable : toute règle en Space Mono ne vise que des `td`', () => {
    const mono = rules('src/components/KTable/KTable.vue').filter(r => /font-family:[^;]*--k-font-mono/.test(r.body))
    expect(mono.length, 'les chiffres restent en Space Mono').toBeGreaterThan(0)
    for (const r of mono) {
      for (const sel of r.selector.split(',')) expect(sel.trim(), `« ${r.selector} » peut viser un th`).toMatch(/^td[.:[]/)
    }
  })

  it('KTable : les règles d\'alignement ne portent pas de police', () => {
    const align = rules('src/components/KTable/KTable.vue').filter(r => /k-table__cell--(start|end|center)/.test(r.selector))
    expect(align.length).toBe(3)
    for (const r of align) expect(r.body, r.selector).not.toMatch(/font/)
  })

  it('KButton : police des boutons explicite, jamais héritée du conteneur', () => {
    const button = rules('src/components/KButton/KButton.vue').find(r => r.selector === '.k-button')
    expect(button?.body).toMatch(/font-family:\s*var\(--k-font-sans,/)
  })

  it('colonne `numeric` : cellules chiffrées et alignées à droite, en-tête jamais chiffré', () => {
    const columns = [
      { key: 'name', label: 'Compte' },
      { key: 'views', label: 'Vues', numeric: true },
      { key: 'do', label: 'Actions', align: 'end' as const },
    ]
    const w = mount(KTable, { props: { caption: 'Comptes', columns, rows: [{ id: 1, name: 'Exemple Conseil', views: 42, do: 'Lever' }] } })
    const ths = w.findAll('th')
    const tds = w.findAll('tbody td')
    for (const th of ths) expect(th.classes()).not.toContain('k-table__cell--num')
    expect(ths[1]!.classes()).toContain('k-table__cell--end')
    expect(tds[1]!.classes()).toEqual(expect.arrayContaining(['k-table__cell--end', 'k-table__cell--num']))
    // Alignée à droite sans être chiffrée : une colonne d'actions.
    expect(tds[2]!.classes()).toContain('k-table__cell--end')
    expect(tds[2]!.classes()).not.toContain('k-table__cell--num')
  })
})
