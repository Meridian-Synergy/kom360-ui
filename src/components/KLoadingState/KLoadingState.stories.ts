import type { Meta, StoryObj } from '@storybook/vue3'
import KLoadingState from './KLoadingState.vue'

const meta: Meta<typeof KLoadingState> = {
  title: 'Composants/KLoadingState',
  component: KLoadingState,
  args: { label: 'Chargement des comptes…' },
  parameters: {
    docs: { description: { component: 'Bloc de chargement de page ou de section. Jamais de loader texte seul : le spinner est toujours rendu.' } },
  },
}
export default meta
type Story = StoryObj<typeof KLoadingState>

export const Playground: Story = {}
export const LibelleMasque: Story = { name: 'Libellé masqué (annoncé)', args: { hideLabel: true } }
