import type { Meta, StoryObj } from '@storybook/vue3'
import KBadge from './KBadge.vue'

const meta: Meta<typeof KBadge> = {
  title: 'Composants/KBadge',
  component: KBadge,
  args: { label: 'Actif', variant: 'success' },
  argTypes: {
    variant: { control: 'select', options: ['neutral', 'primary', 'accent', 'success', 'warning', 'error', 'info', 'beta'] },
  },
}
export default meta
type Story = StoryObj<typeof KBadge>

export const Playground: Story = {}

/** Mention obligatoire sur l'App et le Web pendant la bêta (contrat J1, § 4). */
export const Beta: Story = { name: 'BÊTA', args: { variant: 'beta', label: undefined } }

export const Variantes: Story = {
  render: () => ({
    components: { KBadge },
    template: `
      <div style="display:flex;gap:8px;flex-wrap:wrap">
        <KBadge variant="neutral" label="Brouillon" />
        <KBadge variant="primary" label="Pilote" />
        <KBadge variant="accent" label="Assisté" />
        <KBadge variant="success" label="Actif" />
        <KBadge variant="warning" label="En pause" />
        <KBadge variant="error" label="Coupe-circuit" />
        <KBadge variant="info" label="Nouveau" />
        <KBadge variant="beta" />
      </div>`,
  }),
}
