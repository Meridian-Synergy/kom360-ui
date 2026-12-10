<script setup lang="ts">
import KLoadingState from '../KLoadingState/KLoadingState.vue'

type Row = Record<string, unknown>
type Column = { key: string, label: string, align?: 'start' | 'end' | 'center', numeric?: boolean }

/**
 * KTable : tableau de données simple (pas de tri ni de pagination à ce stade).
 *
 * - `caption` est obligatoire : c'est le nom du tableau pour un lecteur
 *   d'écran ; `hideCaption` le masque à l'écran sans le retirer.
 * - Le tableau défile horizontalement dans son cadre, jamais la page. Le cadre
 *   est focalisable et nommé, pour qu'on puisse le faire défiler au clavier.
 * - Une cellule se personnalise par le slot `cell-<key>` (reçoit `row`, `value`).
 * - Trois états distincts : `loading` (KLoadingState), vide (slot `empty` ou
 *   `emptyLabel`), données.
 * - `align` ne fait qu'aligner. `numeric: true` met les CELLULES (jamais l'en-tête)
 *   en Space Mono à chasse tabulaire, alignées à droite par défaut. Une colonne
 *   d'actions alignée à droite reste donc en Barlow (vécu 2026-12-10 : en-têtes
 *   « ACTIONS », « VUES » et bouton « Lever la pause » en chasse fixe, parce que
 *   la classe d'alignement portait aussi la police).
 */
const props = withDefaults(defineProps<{
  caption: string
  hideCaption?: boolean
  /** Défauté : une prop oubliée rend un tableau vide, pas une exception */
  columns?: Column[]
  rows?: Row[]
  /** Clé d'identité des lignes */
  rowKey?: string
  loading?: boolean
  loadingLabel?: string
  emptyLabel?: string
}>(), {
  columns: () => [],
  rows: () => [],
  rowKey: 'id',
  loadingLabel: 'Loading',
  emptyLabel: 'No data',
})

function alignOf(col: Column): string {
  return `k-table__cell--${col.align ?? (col.numeric ? 'end' : 'start')}`
}

function keyOf(row: Row, index: number): string | number {
  const k = row[props.rowKey]
  return typeof k === 'string' || typeof k === 'number' ? k : index
}
</script>

<template>
  <div class="k-table">
    <KLoadingState v-if="loading" :label="loadingLabel" />
    <div v-else class="k-table__scroll" role="region" :aria-label="caption" tabindex="0">
      <table class="k-table__table">
        <caption class="k-table__caption" :class="{ 'k-table__caption--hidden': hideCaption }">{{ caption }}</caption>
        <thead>
          <tr>
            <th v-for="col in columns" :key="col.key" scope="col" :class="alignOf(col)">
              {{ col.label }}
            </th>
          </tr>
        </thead>
        <tbody>
          <tr v-if="!rows.length">
            <td class="k-table__empty" :colspan="Math.max(columns.length, 1)">
              <slot name="empty">{{ emptyLabel }}</slot>
            </td>
          </tr>
          <tr v-for="(row, i) in rows" v-else :key="keyOf(row, i)">
            <td v-for="col in columns" :key="col.key" :class="[alignOf(col), { 'k-table__cell--num': col.numeric }]">
              <slot :name="`cell-${col.key}`" :row="row" :value="row[col.key]">{{ row[col.key] }}</slot>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<style scoped>
.k-table__scroll {
  overflow-x: auto;
  border: 1px solid var(--k-color-border, #DADCE3);
  border-radius: var(--k-radius-md, 8px);
  background: var(--k-color-surface, #FFFFFF);
}
.k-table__table {
  width: 100%;
  border-collapse: collapse;
  font-size: var(--k-text-sm, 0.875rem);
  color: var(--k-color-text, #1F2430);
}
.k-table__caption {
  padding: var(--k-space-sm, 8px) var(--k-space-md, 16px);
  text-align: start;
  font-weight: 700;
}
.k-table__caption--hidden {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
}
th,
td {
  padding: 10px var(--k-space-md, 16px);
  border-bottom: 1px solid var(--k-color-border, #DADCE3);
  vertical-align: middle;
}
th {
  font-family: var(--k-font-condensed, 'Arial Narrow', sans-serif);
  font-size: var(--k-text-sm, 0.875rem);
  font-weight: 600;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--k-color-muted, #5B6275);
  white-space: nowrap;
}
tbody tr:last-child td { border-bottom: 0; }
tbody tr:hover td { background: var(--k-color-bg, #F7F7F9); }
.k-table__cell--start { text-align: start; }
.k-table__cell--end { text-align: end; }
/* Chiffres : cellules seulement, jamais l'en-tête (Barlow Condensed). */
td.k-table__cell--num { font-family: var(--k-font-mono, ui-monospace, monospace); font-variant-numeric: tabular-nums; }
.k-table__cell--center { text-align: center; }
.k-table__empty {
  padding: var(--k-space-xl, 40px) var(--k-space-md, 16px);
  text-align: center;
  color: var(--k-color-muted, #5B6275);
}
</style>
