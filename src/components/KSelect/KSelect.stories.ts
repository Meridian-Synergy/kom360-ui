import type { Meta, StoryObj } from '@storybook/vue3'
import { ref } from 'vue'
import KSelect from './KSelect.vue'

const meta: Meta<typeof KSelect> = {
  title: 'Formulaires/KSelect',
  component: KSelect,
  parameters: { docs: { description: { component: '`<select>` natif volontaire (mobile, clavier, accessibilité). Pour la langue, c\'est KLocaleSwitcher, jamais ce composant.' } } },
}
export default meta
type Story = StoryObj<typeof KSelect>

export const Playground: Story = {
  render: () => ({
    components: { KSelect },
    setup: () => ({
      mode: ref(''),
      options: [
        { value: 'assisted', label: 'Assisté' },
        { value: 'pilot', label: 'Pilote' },
        { value: 'paused', label: 'En pause', disabled: true },
      ],
    }),
    template: `
      <div style="max-width:320px">
        <KSelect v-model="mode" :options="options" label="Mode du compte" placeholder="Choisir un mode…" />
        <p style="font-size:13px;color:var(--k-color-muted)">Valeur : {{ mode || '(aucune)' }}</p>
      </div>`,
  }),
}
