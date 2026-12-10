import type { Meta, StoryObj } from '@storybook/vue3'
import KBadge from './KBadge.vue'

const meta: Meta<typeof KBadge> = {
  title: 'Composants/KBadge',
  component: KBadge,
  args: { label: 'Actif', variant: 'success' },
  argTypes: {
    variant: { control: 'select', options: ['success', 'warning', 'danger', 'info', 'neutral', 'brand', 'beta'] },
  },
}
export default meta
type Story = StoryObj<typeof KBadge>

export const Playground: Story = {}

/** Mention obligatoire sur l'App et le Web pendant la bêta (contrat J1, § 4). */
export const Beta: Story = { name: 'BÊTA', args: { variant: 'beta', label: undefined } }

/** Règle 3 : chaque état porte son icône ET son libellé ; `brand` et `beta` ne portent pas d'état. */
export const Variantes: Story = {
  render: () => ({
    components: { KBadge },
    template: `
      <div style="display:flex;gap:8px;flex-wrap:wrap">
        <KBadge variant="success" label="Actif" />
        <KBadge variant="warning" label="En pause" />
        <KBadge variant="danger" label="Coupe-circuit" />
        <KBadge variant="info" label="Nouveau" />
        <KBadge variant="neutral" label="Brouillon" />
        <KBadge variant="brand" label="Pilote" />
        <KBadge variant="beta" />
      </div>`,
  }),
}
