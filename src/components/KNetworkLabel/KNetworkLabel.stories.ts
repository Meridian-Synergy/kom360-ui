import type { Meta, StoryObj } from '@storybook/vue3'
import KNetworkLabel from './KNetworkLabel.vue'
import { K_NETWORKS } from '../KNetworkIcon/networks'

const meta: Meta<typeof KNetworkLabel> = {
  title: 'Composants/KNetworkLabel',
  component: KNetworkLabel,
  args: { network: 'linkedin', size: 16, tone: 'brand' },
  argTypes: {
    network: { control: 'select', options: [...K_NETWORKS] },
    tone: { control: 'inline-radio', options: ['brand', 'mono'] },
  },
}
export default meta
type Story = StoryObj<typeof KNetworkLabel>

export const Playground: Story = {}

/** Nom traduit passé par l'App ; à défaut, nom français. */
export const Liste: Story = {
  render: () => ({
    components: { KNetworkLabel },
    setup: () => ({ networks: K_NETWORKS }),
    template: `
      <ul style="list-style:none;padding:0;display:grid;gap:8px">
        <li v-for="n in networks" :key="n"><KNetworkLabel :network="n" /></li>
      </ul>`,
  }),
}

/** Le slot remplace le nom, qu'il doit contenir (compte « Réseau · identifiant »). */
export const AvecIdentifiant: Story = {
  render: () => ({
    components: { KNetworkLabel },
    template: '<KNetworkLabel network="instagram">Instagram · exemple.fr</KNetworkLabel>',
  }),
}
