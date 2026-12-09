import type { Meta, StoryObj } from '@storybook/vue3'
import KContainer from './KContainer.vue'

const meta: Meta<typeof KContainer> = {
  title: 'Gabarits/KContainer',
  component: KContainer,
  parameters: { layout: 'fullscreen' },
}
export default meta
type Story = StoryObj<typeof KContainer>

export const Largeurs: Story = {
  render: () => ({
    components: { KContainer },
    template: `
      <div style="display:grid;gap:12px;padding:16px 0">
        <KContainer v-for="w in ['narrow','default','wide']" :key="w" :width="w">
          <div style="padding:12px;border:1px dashed var(--k-color-border);border-radius:8px">Rail {{ w }}</div>
        </KContainer>
      </div>`,
  }),
}
