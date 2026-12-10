import type { Meta, StoryObj } from '@storybook/vue3'
import KButton from './KButton.vue'

const meta: Meta<typeof KButton> = {
  title: 'Composants/KButton',
  component: KButton,
  args: { variant: 'primary', size: 'md' },
  argTypes: {
    variant: { control: 'select', options: ['primary', 'secondary', 'accent', 'danger', 'ghost'] },
    size: { control: 'select', options: ['sm', 'md', 'lg'] },
  },
  render: args => ({
    components: { KButton },
    setup: () => ({ args }),
    template: '<KButton v-bind="args">Programmer la publication</KButton>',
  }),
}
export default meta
type Story = StoryObj<typeof KButton>

export const Playground: Story = {}

/** La taxonomie figée : une variante par intention, jamais par écran. Aucune variante d'état (règle 2), sauf `danger`. */
export const Variantes: Story = {
  render: () => ({
    components: { KButton },
    template: `
      <div style="display:flex;gap:12px;flex-wrap:wrap;align-items:center">
        <KButton>Primaire</KButton>
        <KButton variant="secondary">Annuler</KButton>
        <KButton variant="accent">Accent</KButton>
        <KButton variant="danger">Arrêt d'urgence</KButton>
        <KButton variant="ghost">Voir le détail</KButton>
        <KButton loading>Envoi</KButton>
        <KButton disabled>Indisponible</KButton>
      </div>`,
  }),
}
