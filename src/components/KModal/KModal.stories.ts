import type { Meta, StoryObj } from '@storybook/vue3'
import { ref } from 'vue'
import KModal from './KModal.vue'
import KButton from '../KButton/KButton.vue'

const meta: Meta<typeof KModal> = {
  title: 'Composants/KModal',
  component: KModal,
  parameters: { docs: { description: { component: 'Sur `<dialog>` + `showModal()`. Ouverte tant que montée (`v-if`), émet `close` (bouton, Échap, clic sur le voile).' } } },
}
export default meta
type Story = StoryObj<typeof KModal>

export const Confirmation: Story = {
  render: () => ({
    components: { KModal, KButton },
    setup: () => ({ open: ref(false) }),
    template: `
      <div>
        <KButton @click="open = true">Révoquer la clé de poste</KButton>
        <KModal v-if="open" title="Révoquer la clé ?" close-label="Fermer" @close="open = false">
          <p style="margin:0">Le poste « Exemple-01 » ne pourra plus se connecter. Cette action est définitive.</p>
          <template #footer>
            <KButton variant="secondary" @click="open = false">Annuler</KButton>
            <KButton variant="danger" @click="open = false">Révoquer</KButton>
          </template>
        </KModal>
      </div>`,
  }),
}
