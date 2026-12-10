import type { Meta, StoryObj } from '@storybook/vue3'
import KBadge from '../components/KBadge/KBadge.vue'
import KButton from '../components/KButton/KButton.vue'
import KDelta from '../components/KDelta/KDelta.vue'
import KWordmark from '../components/KWordmark/KWordmark.vue'

/**
 * Charte « Menthe ajustée » (décision de Denis, 2026-12-10).
 *
 * Marque menthe bleu-vert, ADN Meridian Synergy « en pointillé » : encre et
 * or, l'or réservé au logo. Basculer le thème dans la barre d'outils : chaque
 * nuancier se relit en clair et en sombre. Les quatre règles sont vérifiées par
 * test/charte.spec.ts, test/contrast.spec.ts et les tests de montage.
 */
const meta: Meta = {
  title: 'Fondations/Charte',
  parameters: {
    docs: {
      description: {
        component: [
          'Charte « Menthe ajustée ». Quatre règles :',
          '1. **Deux verts écartés** : marque ≈176°, succès ≈142° ; un test échoue sous 25° d\'écart.',
          '2. **Rôles séparés** : `--k-primary-*` (marque : ce qui se clique) et `--k-success-*`, `--k-warning-*`, `--k-danger-*`, `--k-info-*`, `--k-neutral-*` (états). Un bouton n\'a pas de variante d\'état, sauf `danger` (arrêt, suppression).',
          '3. **Jamais la couleur seule** : un état porte une icône et un libellé ; une variation porte flèche et signe (▲ +38, ▼ −4, = 0).',
          '4. **Graphiques neutres** : séries en marque (`--k-chart-series-*`), seules les variations prennent les couleurs d\'état.',
        ].join('\n'),
      },
    },
  },
}
export default meta

const card = 'border:1px solid var(--k-color-border);border-radius:8px;overflow:hidden;background:var(--k-color-surface)'
const grid = 'display:grid;grid-template-columns:repeat(auto-fill,minmax(170px,1fr));gap:12px'

function swatches(list: [string, string][]) {
  return {
    setup: () => ({ list, card, grid }),
    template: `
      <div :style="grid">
        <div v-for="[token, name] in list" :key="token" :style="card">
          <div :style="{ background: 'var(' + token + ')', height: '56px' }" />
          <div style="padding:8px 10px;font-size:13px">
            <strong>{{ name }}</strong><br><code style="font-size:11px;color:var(--k-color-muted)">{{ token }}</code>
          </div>
        </div>
      </div>`,
  }
}

export const Marque: StoryObj = {
  name: 'Marque (ce qui se clique)',
  render: () => swatches([
    ['--k-primary-solid', 'Aplat (bouton principal)'],
    ['--k-primary-hover', 'Aplat au survol'],
    ['--k-primary-text', 'Texte de marque (lien, menu actif)'],
    ['--k-primary-tint', 'Teinte (menu actif, BÊTA)'],
    ['--k-gold', 'Or : logo et détail seulement'],
  ]),
}

export const Neutres: StoryObj = {
  render: () => swatches([
    ['--k-color-bg', 'Fond'],
    ['--k-color-surface', 'Surface'],
    ['--k-color-border', 'Bord'],
    ['--k-color-text', 'Texte (encre)'],
    ['--k-color-muted', 'Texte atténué'],
  ]),
}

const STATES = [
  ['success', 'Succès', 'Publié'],
  ['warning', 'Attention', 'Quota proche'],
  ['danger', 'Erreur et arrêt', 'Coupe-circuit'],
  ['info', 'Information', 'Nouveau'],
  ['neutral', 'Neutre', 'Brouillon'],
] as const

export const Etats: StoryObj = {
  name: 'États (règles 2 et 3)',
  render: () => ({
    components: { KBadge },
    setup: () => ({ states: STATES, card, grid }),
    template: `
      <div :style="grid">
        <div v-for="[s, name, label] in states" :key="s" :style="card">
          <div :style="{ background: 'var(--k-' + s + '-bg)', color: 'var(--k-' + s + '-text)', padding: '14px 10px', fontWeight: 600 }">{{ name }}</div>
          <div style="padding:10px;display:grid;gap:6px;font-size:12px">
            <KBadge :variant="s" :label="label" />
            <code style="color:var(--k-color-muted)">--k-{{ s }}-text / -bg / -solid</code>
          </div>
        </div>
      </div>`,
  }),
}

export const Typographie: StoryObj = {
  render: () => ({
    components: { KBadge, KWordmark },
    template: `
      <div style="display:grid;gap:16px;max-width:640px">
        <KWordmark size="lg" />
        <h2 style="margin:0">Barlow 700 : vos réseaux, pilotés par l'agent</h2>
        <p style="margin:0">Barlow 400 pour le texte courant. <strong style="font-weight:600">Barlow 600</strong> pour l'emphase.</p>
        <div style="display:flex;gap:12px;align-items:center">
          <span class="k-caps" style="color:var(--k-color-muted)">Section de menu</span>
          <KBadge variant="beta" />
        </div>
        <div class="k-num" style="font-size:28px">1 284 <span style="font-size:14px;color:var(--k-color-muted)">publications</span></div>
      </div>`,
  }),
}

export const Regle2Boutons: StoryObj = {
  name: 'Règle 2 : boutons en marque',
  render: () => ({
    components: { KButton },
    template: `
      <div style="display:flex;gap:12px;flex-wrap:wrap">
        <KButton>Publier</KButton>
        <KButton variant="accent">Programmer</KButton>
        <KButton variant="secondary">Annuler</KButton>
        <KButton variant="ghost">Voir le détail</KButton>
        <KButton variant="danger">Arrêt d'urgence</KButton>
      </div>`,
  }),
}

/** Règle 4 : la courbe est en marque ; seule la variation est colorée par l'état. */
export const Regle4Graphique: StoryObj = {
  name: 'Règle 4 : graphique neutre',
  render: () => ({
    components: { KDelta },
    setup: () => ({ card }),
    template: `
      <div :style="card + ';padding:16px;max-width:420px'">
        <div style="display:flex;justify-content:space-between;align-items:baseline">
          <span class="k-caps" style="color:var(--k-color-muted)">Interactions</span>
          <KDelta :value="38" />
        </div>
        <div class="k-num" style="font-size:28px;margin:4px 0 8px">412</div>
        <svg viewBox="0 0 300 80" width="100%" height="80" aria-hidden="true">
          <line x1="0" y1="79" x2="300" y2="79" style="stroke:var(--k-chart-grid)" />
          <polyline points="0,60 40,52 80,58 120,40 160,44 200,30 240,26 300,12" fill="none" style="stroke:var(--k-chart-series-1)" stroke-width="2.5" />
          <polyline points="0,70 40,66 80,68 120,60 160,62 200,58 240,56 300,50" fill="none" style="stroke:var(--k-chart-series-2)" stroke-width="2" stroke-dasharray="4 4" />
        </svg>
        <div style="display:flex;gap:16px;margin-top:8px"><KDelta :value="-4" /><KDelta :value="0" /></div>
      </div>`,
  }),
}
