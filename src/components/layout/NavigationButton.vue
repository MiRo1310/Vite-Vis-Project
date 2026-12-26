<script setup lang="ts">
import { type NavigationItem } from "@/types/types.ts";
import NavigationButtonInner from "./NavigationButtonInner.vue";

defineProps<{ navigation: NavigationItem; small?: boolean }>();
</script>

<template>
  <RouterLink v-if="!navigation.externalLink" :to="{ path: navigation.to }">
    <NavigationButtonInner :navigation="navigation" :small="small" />
  </RouterLink>

  <a v-else :href="navigation.to">
    <NavigationButtonInner :navigation="navigation" :small="small" />
  </a>
</template>
