import type { Meta, StoryObj } from '@storybook/vue3'
import KDelta from './KDelta.vue'

const meta: Meta<typeof KDelta> = {
  title: 'Composants/KDelta',
  component: KDelta,
  args: { value: 38 },
}
export default meta
type Story = StoryObj<typeof KDelta>

export const Playground: Story = {}

/** Flèche et signe toujours rendus (règle 3) ; seule la variation prend une couleur d'état (règle 4). */
export const Variations: Story = {
  render: () => ({
    components: { KDelta },
    template: `
      <div style="display:flex;gap:24px;align-items:center">
        <KDelta :value="38" />
        <KDelta :value="-4" />
        <KDelta :value="0" />
        <KDelta :value="-12" unit=" %" good-when="down" />
      </div>`,
  }),
}
