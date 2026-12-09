import type { Meta, StoryObj } from '@storybook/vue3'
import KCard from './KCard.vue'
import KButton from '../KButton/KButton.vue'
import KBadge from '../KBadge/KBadge.vue'

const meta: Meta<typeof KCard> = {
  title: 'Composants/KCard',
  component: KCard,
}
export default meta
type Story = StoryObj<typeof KCard>

export const AvecPied: Story = {
  name: 'Avec titre et pied',
  render: () => ({
    components: { KCard, KButton, KBadge },
    template: `
      <KCard title="Compte LinkedIn d'Exemple" style="max-width:420px">
        <p style="margin:0">Mode <KBadge variant="accent" label="Assisté" />, 12 actions cette semaine.</p>
        <template #footer>
          <KButton variant="secondary" size="sm">Règles</KButton>
          <KButton size="sm">Ouvrir</KButton>
        </template>
      </KCard>`,
  }),
}
