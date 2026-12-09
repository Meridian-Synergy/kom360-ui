import type { Meta, StoryObj } from '@storybook/vue3'
import { ref } from 'vue'
// Le DS n'émet que les classes `fi fi-xx` : la feuille est fournie par l'APP.
// Importée ici uniquement pour que l'aperçu montre de vrais drapeaux.
import 'flag-icons/css/flag-icons.min.css'
import KLocaleSwitcher from './KLocaleSwitcher.vue'

const meta: Meta<typeof KLocaleSwitcher> = {
  title: 'Composants/KLocaleSwitcher',
  component: KLocaleSwitcher,
  parameters: {
    docs: {
      description: {
        component:
          'Dropdown à drapeaux (décision PLAYBOOK 02-DS-UI), jamais un `<select>` ni une liste à plat. '
          + 'Drapeau ≠ langue : l\'anglais prend `gb`. Sous 48rem, drapeau seul.',
      },
    },
  },
}
export default meta
type Story = StoryObj<typeof KLocaleSwitcher>

const LOCALES = [
  { code: 'fr', name: 'Français', flag: 'fr' },
  { code: 'en', name: 'English', flag: 'gb' },
  { code: 'es', name: 'Español', flag: 'es' },
]

export const Playground: Story = {
  render: () => ({
    components: { KLocaleSwitcher },
    setup: () => ({ locale: ref('fr'), locales: LOCALES }),
    template: `
      <div style="display:flex;justify-content:flex-end;padding:8px 0 200px">
        <KLocaleSwitcher v-model="locale" :locales="locales" label="Langue" />
      </div>`,
  }),
}

/** Sans `:locales`, le composant rend un état vide, il ne plante pas. */
export const SansLocales: Story = {
  name: 'Prop oubliée',
  render: () => ({
    components: { KLocaleSwitcher },
    setup: () => ({ locale: ref('fr') }),
    template: '<KLocaleSwitcher v-model="locale" label="Langue" />',
  }),
}
