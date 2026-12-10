import type { Meta, StoryObj } from '@storybook/vue3'
import KTable from './KTable.vue'
import KBadge from '../KBadge/KBadge.vue'
import KButton from '../KButton/KButton.vue'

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
  { key: 'actions', label: 'Actions (7 j)', numeric: true },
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
        <template #cell-mode="{ value }"><KBadge :label="value" :variant="value === 'En pause' ? 'warning' : 'brand'" /></template>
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
/** Colonne d'actions alignée à droite : en-tête et bouton restent en Barlow. */
export const AvecActions: Story = {
  name: 'Avec actions',
  render: () => ({
    components: { KTable, KButton },
    setup: () => ({
      columns: [
        { key: 'name', label: 'Compte' },
        { key: 'actions', label: 'Actions (7 j)', numeric: true },
        { key: 'do', label: 'Actions', align: 'end' as const },
      ],
      rows,
    }),
    template: `
      <KTable caption="Comptes sociaux" :columns="columns" :rows="rows">
        <template #cell-do><KButton size="sm" variant="secondary">Lever la pause</KButton></template>
      </KTable>`,
  }),
}
