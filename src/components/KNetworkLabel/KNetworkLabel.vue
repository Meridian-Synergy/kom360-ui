<script setup lang="ts">
import { computed } from 'vue'
import KNetworkIcon from '../KNetworkIcon/KNetworkIcon.vue'
import { NETWORK_NAME, type KNetwork } from '../KNetworkIcon/networks'

/**
 * KNetworkLabel : le logo d'un réseau ET son nom, côte à côte.
 *
 * C'est la forme par défaut pour nommer un réseau à l'écran : le logo aide à
 * reconnaître, le nom (texte réel, lu par les lecteurs d'écran) dit de quoi il
 * s'agit. Le consommateur passe le nom TRADUIT (`name`) ; sans nom, le nom
 * français par défaut, jamais une icône seule. Le contenu du slot remplace le
 * nom (ex. « Instagram · exemple.fr ») ; il doit alors le contenir.
 */
const props = withDefaults(defineProps<{
  network: KNetwork
  name?: string
  size?: number
  tone?: 'brand' | 'mono'
}>(), { size: 16, tone: 'brand' })

const text = computed(() => props.name?.trim() || NETWORK_NAME[props.network] || String(props.network))
</script>

<template>
  <span class="k-network-label" :data-network="network">
    <KNetworkIcon :network="network" :size="size" :tone="tone" class="k-network-label__icon" />
    <span class="k-network-label__name"><slot>{{ text }}</slot></span>
  </span>
</template>

<style scoped>
.k-network-label {
  display: inline-flex;
  align-items: center;
  gap: 0.4em;
  min-width: 0;
  max-width: 100%;
  vertical-align: middle;
}
/* `break-word`, pas `anywhere` : `anywhere` abaisse la largeur minimale du nom à
 * une lettre, et une colonne de tableau étroite l'écrivait lettre par lettre
 * (journal de l'App à 375 px, 10/12). `break-word` ne coupe qu'un mot trop long. */
.k-network-label__name { min-width: 0; overflow-wrap: break-word; }
</style>
