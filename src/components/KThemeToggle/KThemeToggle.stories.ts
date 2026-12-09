import type { Meta, StoryObj } from '@storybook/vue3'
import { ref } from 'vue'
import KThemeToggle from './KThemeToggle.vue'

const meta: Meta<typeof KThemeToggle> = {
  title: 'Composants/KThemeToggle',
  component: KThemeToggle,
  parameters: {
    docs: { description: { component: 'Contrôlé : le consommateur persiste le choix et pose `data-theme` sur `<html>`.' } },
  },
}
export default meta
type Story = StoryObj<typeof KThemeToggle>

export const Playground: Story = {
  render: () => ({
    components: { KThemeToggle },
    setup: () => ({ theme: ref<'light' | 'dark'>('light') }),
    template: '<div style="display:flex;gap:12px;align-items:center"><KThemeToggle v-model="theme" light-label="Passer en thème clair" dark-label="Passer en thème sombre" /><span>{{ theme }}</span></div>',
  }),
}
