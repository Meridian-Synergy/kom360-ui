import type { Meta, StoryObj } from '@storybook/vue3'

/**
 * La palette de la charte, lue depuis les tokens. Basculer le thème dans la
 * barre d'outils : les tokens sémantiques changent, la marque non.
 */
const SWATCHES = [
  ['--k-color-primary', 'Primaire (aplat des CTA)'],
  ['--k-color-primary-text', 'Primaire en texte'],
  ['--k-color-ink', 'Encre'],
  ['--k-color-accent', 'Accent sarcelle'],
  ['--k-color-bg', 'Fond'],
  ['--k-color-surface', 'Surface'],
  ['--k-color-border', 'Bordure'],
  ['--k-color-text', 'Texte'],
  ['--k-color-muted', 'Texte secondaire'],
  ['--k-color-success', 'Succès'],
  ['--k-color-warning', 'Attention'],
  ['--k-color-error', 'Erreur'],
  ['--k-color-info', 'Information'],
  ['--k-color-beta-bg', 'Fond BÊTA'],
  ['--k-color-beta-text', 'Texte BÊTA'],
]

const meta: Meta = { title: 'Fondations/Charte' }
export default meta

export const Palette: StoryObj = {
  render: () => ({
    setup: () => ({ swatches: SWATCHES }),
    template: `
      <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(180px,1fr));gap:16px">
        <div v-for="[token, name] in swatches" :key="token"
             style="border:1px solid var(--k-color-border);border-radius:8px;overflow:hidden;background:var(--k-color-surface)">
          <div :style="{ background: 'var(' + token + ')', height: '64px' }" />
          <div style="padding:8px 10px;font-size:13px">
            <strong>{{ name }}</strong><br><code style="font-size:11px;color:var(--k-color-muted)">{{ token }}</code>
          </div>
        </div>
      </div>`,
  }),
}
