<script setup lang="ts">
import { computed } from 'vue'
import { BRAND_ICON, NETWORK_BRAND, type KNetwork } from './networks'

/**
 * KNetworkIcon : le logo d'un réseau social, tracé Simple Icons (CC0) tel quel.
 *
 * Deux tons, jamais un troisième :
 *   brand → couleur officielle de la marque (`--k-network-*`), passée en
 *           blanc sur fond sombre pour les logos que leur charte prévoit ainsi
 *           (X, TikTok, LinkedIn) ;
 *   mono  → `currentColor`, pour une liste dense ou un texte d'état.
 *
 * Toujours DÉCORATIF (`aria-hidden`) : le nom du réseau est écrit à côté
 * (règle « jamais un signe seul »). Pour l'icône et le nom ensemble, utiliser
 * KNetworkLabel. Un réseau inconnu ne rend rien plutôt qu'un logo faux.
 */
const props = withDefaults(defineProps<{
  network: KNetwork
  size?: number
  tone?: 'brand' | 'mono'
}>(), { size: 16, tone: 'brand' })

const brand = computed(() => NETWORK_BRAND[props.network])
const icon = computed(() => (brand.value ? BRAND_ICON[brand.value] : null))
</script>

<template>
  <svg
    v-if="icon"
    class="k-network-icon"
    :class="[`k-network-icon--${brand}`, `k-network-icon--${tone}`]"
    :width="size"
    :height="size"
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
    focusable="false"
    :data-network="network"
  >
    <path :d="icon.path" />
  </svg>
</template>

<style scoped>
.k-network-icon { flex-shrink: 0; display: inline-block; vertical-align: -0.125em; }
.k-network-icon--brand.k-network-icon--instagram { color: var(--k-network-instagram, #ff0069); }
.k-network-icon--brand.k-network-icon--linkedin { color: var(--k-network-linkedin, #0a66c2); }
.k-network-icon--brand.k-network-icon--tiktok { color: var(--k-network-tiktok, #000000); }
.k-network-icon--brand.k-network-icon--youtube { color: var(--k-network-youtube, #ff0000); }
.k-network-icon--brand.k-network-icon--x { color: var(--k-network-x, #000000); }
.k-network-icon--brand.k-network-icon--facebook { color: var(--k-network-facebook, #0866ff); }
.k-network-icon--brand.k-network-icon--reddit { color: var(--k-network-reddit, #ff4500); }
</style>
