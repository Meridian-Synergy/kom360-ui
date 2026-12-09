import type { Meta, StoryObj } from '@storybook/vue3'
import KField from './KField.vue'

const meta: Meta<typeof KField> = {
  title: 'Formulaires/KField',
  component: KField,
  parameters: { docs: { description: { component: 'Libellé + aide + erreur autour de n\'importe quel contrôle. Toujours lier `controlId` et `describedBy` sur le contrôle.' } } },
}
export default meta
type Story = StoryObj<typeof KField>

export const AutourDUnTextarea: Story = {
  name: 'Autour d\'un textarea',
  render: () => ({
    components: { KField },
    template: `
      <KField label="Message d'accroche" hint="Visible par la cible, 280 caractères au plus" required requiredLabel="(obligatoire)" v-slot="{ controlId, describedBy }">
        <textarea :id="controlId" :aria-describedby="describedBy" rows="3"
          style="width:100%;padding:10px;border:1px solid var(--k-color-border);border-radius:8px;background:var(--k-color-surface);color:var(--k-color-text);font:inherit" />
      </KField>`,
  }),
}
