// @vitest-environment node
import { describe, expect, it } from 'vitest'
import { createSSRApp, h } from 'vue'
import { renderToString } from '@vue/server-renderer'
import * as DS from '../src/index'

/**
 * Le Web Kom360 est rendu côté serveur (Nuxt SSR). Un composant qui touche
 * `document` ou `window` hors d'un hook de montage plante le rendu serveur :
 * 500 sur la page, alors que tout passe en navigateur. Ici, environnement
 * `node` : pas de `document` du tout.
 */
const REQUIRED_PROPS: Record<string, Record<string, unknown>> = {
  KLoadingState: { label: 'Chargement' },
  KLocaleSwitcher: { modelValue: 'fr', locales: [{ code: 'fr', name: 'Français', flag: 'fr' }] },
  KModal: { title: 'Titre' },
  KTable: { caption: 'Comptes', columns: [{ key: 'name', label: 'Compte' }], rows: [{ id: 1, name: 'Exemple' }] },
  KEmptyState: { title: 'Vide' },
  KNetworkIcon: { network: 'instagram' },
  KNetworkLabel: { network: 'linkedin' },
  KSelect: { modelValue: 'a', options: [{ value: 'a', label: 'A' }] },
}

describe('rendu serveur', () => {
  // Les composants seulement : l'index exporte aussi des données (K_NETWORKS, NETWORK_NAME).
  const components = (Object.entries(DS) as [string, object][])
    .filter(([, v]) => !!v && typeof v === 'object' && !Array.isArray(v) && ('setup' in v || 'render' in v))

  it('l\'index exporte des composants', () => {
    expect(components.length).toBeGreaterThan(5)
  })

  it.each(components)('%s se rend sans document', async (name, component) => {
    const app = createSSRApp({ render: () => h(component, REQUIRED_PROPS[name] ?? {}, { default: () => 'x' }) })
    const html = await renderToString(app)
    expect(html.length).toBeGreaterThan(10)
  })
})
