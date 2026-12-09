import type { Meta, StoryObj } from '@storybook/vue3'
import KSpinner from './KSpinner.vue'

const meta: Meta<typeof KSpinner> = {
  title: 'Composants/KSpinner',
  component: KSpinner,
  args: { size: 32 },
  parameters: {
    docs: { description: { component: 'Indicateur en ligne (widget, bouton). Pour une page ou une section : KLoadingState.' } },
  },
}
export default meta
type Story = StoryObj<typeof KSpinner>

export const Playground: Story = {}
export const Tailles: Story = {
  render: () => ({
    components: { KSpinner },
    template: '<div style="display:flex;gap:16px;align-items:center;color:var(--k-color-primary-text)"><KSpinner :size="14" /><KSpinner :size="24" /><KSpinner :size="40" label="Chargement" /></div>',
  }),
}
