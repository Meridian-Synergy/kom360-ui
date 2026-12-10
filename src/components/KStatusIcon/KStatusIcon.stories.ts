import type { Meta, StoryObj } from '@storybook/vue3'
import KStatusIcon from './KStatusIcon.vue'

const meta: Meta<typeof KStatusIcon> = {
  title: 'Composants/KStatusIcon',
  component: KStatusIcon,
  args: { status: 'success', size: 16 },
  argTypes: { status: { control: 'select', options: ['success', 'warning', 'danger', 'info', 'neutral'] } },
}
export default meta
type Story = StoryObj<typeof KStatusIcon>

export const Playground: Story = {}

/** Une forme par état : l'état se lit sans la couleur (règle 3). */
export const Formes: Story = {
  render: () => ({
    components: { KStatusIcon },
    template: `
      <div style="display:flex;gap:20px;align-items:center">
        <span style="color:var(--k-success-text)"><KStatusIcon status="success" :size="20" /></span>
        <span style="color:var(--k-warning-text)"><KStatusIcon status="warning" :size="20" /></span>
        <span style="color:var(--k-danger-text)"><KStatusIcon status="danger" :size="20" /></span>
        <span style="color:var(--k-info-text)"><KStatusIcon status="info" :size="20" /></span>
        <span style="color:var(--k-neutral-text)"><KStatusIcon status="neutral" :size="20" /></span>
      </div>`,
  }),
}
