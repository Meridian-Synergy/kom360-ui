import type { Meta, StoryObj } from '@storybook/vue3'
import KNetworkIcon from './KNetworkIcon.vue'
import { K_NETWORKS } from './networks'

const meta: Meta<typeof KNetworkIcon> = {
  title: 'Composants/KNetworkIcon',
  component: KNetworkIcon,
  args: { network: 'instagram', size: 24, tone: 'brand' },
  argTypes: {
    network: { control: 'select', options: [...K_NETWORKS] },
    tone: { control: 'inline-radio', options: ['brand', 'mono'] },
  },
  parameters: {
    docs: { description: { component: 'Logo Simple Icons (CC0) tel quel, décoratif : le nom du réseau est toujours écrit à côté (voir KNetworkLabel).' } },
  },
}
export default meta
type Story = StoryObj<typeof KNetworkIcon>

export const Playground: Story = {}

/** Les réseaux de Kom360, couleur officielle puis monochrome. Le nom accompagne toujours le logo. */
export const Tous: Story = {
  render: () => ({
    components: { KNetworkIcon },
    setup: () => ({ networks: K_NETWORKS }),
    template: `
      <div style="display:grid;grid-template-columns:repeat(3,max-content);gap:12px 20px;align-items:center">
        <template v-for="n in networks" :key="n">
          <KNetworkIcon :network="n" :size="24" />
          <KNetworkIcon :network="n" :size="24" tone="mono" />
          <span>{{ n }}</span>
        </template>
      </div>`,
  }),
}
