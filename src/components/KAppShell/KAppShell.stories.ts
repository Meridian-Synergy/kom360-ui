import type { Meta, StoryObj } from '@storybook/vue3'
import { ref } from 'vue'
import 'flag-icons/css/flag-icons.min.css'
import KAppShell from './KAppShell.vue'
import KBadge from '../KBadge/KBadge.vue'
import KButton from '../KButton/KButton.vue'
import KLocaleSwitcher from '../KLocaleSwitcher/KLocaleSwitcher.vue'
import KThemeToggle from '../KThemeToggle/KThemeToggle.vue'
import KWordmark from '../KWordmark/KWordmark.vue'

const meta: Meta<typeof KAppShell> = {
  title: 'Gabarits/KAppShell',
  component: KAppShell,
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component:
          'Gabarit en L : la colonne monte jusqu\'en haut et porte la marque ; la barre ne couvre que le contenu. '
          + 'Sous 900 px, la colonne devient un tiroir (une seule instance) et la marque passe dans la barre.',
      },
    },
  },
}
export default meta
type Story = StoryObj<typeof KAppShell>

export const Application: Story = {
  render: () => ({
    components: { KAppShell, KBadge, KButton, KLocaleSwitcher, KThemeToggle, KWordmark },
    setup: () => {
      const theme = ref<'light' | 'dark'>('light')
      const setTheme = (t: 'light' | 'dark') => {
        theme.value = t
        document.documentElement.setAttribute('data-theme', t)
      }
      return {
        open: ref(false),
        locale: ref('fr'),
        theme,
        setTheme,
        locales: [
          { code: 'fr', name: 'Français', flag: 'fr' },
          { code: 'en', name: 'English', flag: 'gb' },
          { code: 'es', name: 'Español', flag: 'es' },
        ],
        sections: [
          { title: 'Engagement', items: ['Tableau de bord', 'Comptes sociaux', 'Cibles'] },
          { title: 'Pilotage', items: ['Règles', 'Journal', 'Postes'] },
        ],
      }
    },
    template: `
      <KAppShell v-model:open="open" menu-label="Ouvrir le menu" close-label="Fermer le menu" nav-label="Navigation principale">
        <template #brand>
          <KWordmark size="sm" />
          <KBadge variant="beta" style="margin-left:8px" />
        </template>
        <template #nav="{ close }">
          <div v-for="s in sections" :key="s.title" style="margin-bottom:16px">
            <p style="margin:8px 8px 4px;font-size:11px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:var(--k-color-muted)">{{ s.title }}</p>
            <a v-for="item in s.items" :key="item" href="#" @click.prevent="close()"
               style="display:block;padding:8px;border-radius:6px;color:var(--k-color-text);text-decoration:none">{{ item }}</a>
          </div>
        </template>
        <template #side-footer>
          <a href="#" style="display:block;padding:8px;color:var(--k-color-text);text-decoration:none">Mon compte</a>
        </template>
        <template #bar>
          <KLocaleSwitcher v-model="locale" :locales="locales" label="Langue" />
          <KThemeToggle :model-value="theme" @update:model-value="setTheme" light-label="Passer en thème clair" dark-label="Passer en thème sombre" />
        </template>
        <div style="padding:24px">
          <h1 style="margin-top:0">Tableau de bord</h1>
          <p>Organisation Exemple, 3 comptes sociaux suivis.</p>
          <KButton>Démarrer une session</KButton>
        </div>
        <template #footer>v0.1.0 · build dev</template>
      </KAppShell>`,
  }),
}
