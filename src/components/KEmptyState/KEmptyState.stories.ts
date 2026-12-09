import type { Meta, StoryObj } from '@storybook/vue3'
import KEmptyState from './KEmptyState.vue'
import KButton from '../KButton/KButton.vue'

const meta: Meta<typeof KEmptyState> = {
  title: 'Composants/KEmptyState',
  component: KEmptyState,
}
export default meta
type Story = StoryObj<typeof KEmptyState>

export const AvecAction: Story = {
  name: 'Avec action',
  render: () => ({
    components: { KEmptyState, KButton },
    template: `
      <KEmptyState title="Aucun compte social" description="Ajoutez un premier compte pour que le copilote prépare vos sessions d'engagement.">
        <template #action><KButton>Ajouter un compte</KButton></template>
      </KEmptyState>`,
  }),
}
