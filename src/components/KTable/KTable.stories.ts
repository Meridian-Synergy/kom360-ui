import type { Meta, StoryObj } from '@storybook/vue3'
import KTable from './KTable.vue'
import KBadge from '../KBadge/KBadge.vue'

const meta: Meta<typeof KTable> = {
  title: 'Composants/KTable',
  component: KTable,
}
export default meta
type Story = StoryObj<typeof KTable>

const columns = [
  { key: 'name', label: 'Compte' },
  { key: 'network', label: 'Réseau' },
  { key: 'mode', label: 'Mode' },
  { key: 'actions', label: 'Actions (7 j)', align: 'end' as const },
]
const rows = [
  { id: 1, name: 'Exemple Conseil', network: 'LinkedIn', mode: 'Assisté', actions: 42 },
  { id: 2, name: 'Exemple Boutique', network: 'Instagram', mode: 'Pilote', actions: 7 },
  { id: 3, name: 'Exemple Asso', network: 'Facebook', mode: 'En pause', actions: 0 },
]

export const Donnees: Story = {
  name: 'Données',
  render: () => ({
    components: { KTable, KBadge },
    setup: () => ({ columns, rows }),
    template: `
      <KTable caption="Comptes sociaux" :columns="columns" :rows="rows">
        <template #cell-mode="{ value }"><KBadge :label="value" :variant="value === 'Pilote' ? 'primary' : value === 'Assisté' ? 'accent' : 'neutral'" /></template>
      </KTable>`,
  }),
}
export const Vide: Story = {
  render: () => ({
    components: { KTable },
    setup: () => ({ columns }),
    template: '<KTable caption="Comptes sociaux" :columns="columns" :rows="[]" empty-label="Aucun compte pour l\'instant" />',
  }),
}
export const Chargement: Story = {
  render: () => ({
    components: { KTable },
    setup: () => ({ columns }),
    template: '<KTable caption="Comptes sociaux" :columns="columns" loading loading-label="Chargement des comptes" />',
  }),
}
