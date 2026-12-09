import type { Meta, StoryObj } from '@storybook/vue3'
import { ref } from 'vue'
import KInput from './KInput.vue'

const meta: Meta<typeof KInput> = {
  title: 'Formulaires/KInput',
  component: KInput,
}
export default meta
type Story = StoryObj<typeof KInput>

export const Champs: Story = {
  render: () => ({
    components: { KInput },
    setup: () => ({ email: ref('contact@example.org'), name: ref(''), pwd: ref('') }),
    template: `
      <div style="display:grid;gap:16px;max-width:420px">
        <KInput v-model="email" type="email" label="Adresse e-mail" hint="Le lien de connexion part à cette adresse" autocomplete="email" />
        <KInput v-model="name" label="Nom de l'organisation" required requiredLabel="(obligatoire)" error="Indiquez un nom" />
        <KInput v-model="pwd" type="password" label="Clé de poste" reveal-label="Afficher" hide-reveal-label="Masquer"
          shown-announcement="La clé est visible" hidden-announcement="La clé est masquée" />
        <KInput label="Désactivé" model-value="Organisation Exemple" disabled />
      </div>`,
  }),
}
