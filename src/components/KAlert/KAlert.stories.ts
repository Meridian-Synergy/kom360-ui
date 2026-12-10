import type { Meta, StoryObj } from '@storybook/vue3'
import KAlert from './KAlert.vue'

const meta: Meta<typeof KAlert> = {
  title: 'Composants/KAlert',
  component: KAlert,
  parameters: { docs: { description: { component: 'Message À PROPOS de quelque chose. Ni un état vide (KEmptyState), ni un chargement (KLoadingState).' } } },
}
export default meta
type Story = StoryObj<typeof KAlert>

export const Variantes: Story = {
  render: () => ({
    components: { KAlert },
    template: `
      <div style="display:grid;gap:12px;max-width:560px">
        <KAlert variant="info" title="Session programmée">La prochaine session démarre à 9 h.</KAlert>
        <KAlert variant="success">Règles enregistrées.</KAlert>
        <KAlert variant="warning" title="Quota du jour presque atteint">8 actions sur 10.</KAlert>
        <KAlert variant="danger" title="Lien expiré">Demandez un nouveau lien de connexion.</KAlert>
      </div>`,
  }),
}
