import type { Meta, StoryObj } from '@storybook/vue3'
import KWordmark from './KWordmark.vue'

const meta: Meta<typeof KWordmark> = {
  title: 'Composants/KWordmark',
  component: KWordmark,
  args: { size: 'md' },
  argTypes: { size: { control: 'select', options: ['sm', 'md', 'lg'] } },
}
export default meta
type Story = StoryObj<typeof KWordmark>

export const Playground: Story = {}
export const Tailles: Story = {
  render: () => ({
    components: { KWordmark },
    template: '<div style="display:flex;gap:24px;align-items:baseline"><KWordmark size="sm" /><KWordmark /><KWordmark size="lg" /></div>',
  }),
}
