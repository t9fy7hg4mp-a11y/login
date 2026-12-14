<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import PublicLayout from './layouts/PublicLayout.vue'
import AuthLayout from './layouts/AuthLayout.vue'
import AppLayout from './layouts/AppLayout.vue'

const route = useRoute()

const Layout = computed(() => {
  const layout = route.meta.layout || 'public'
  switch (layout) {
    case 'auth': return AuthLayout
    case 'app': return AppLayout
    default: return PublicLayout
  }
})
</script>

<template>
  <component :is="Layout">
    <RouterView />
  </component>
</template>

<style>
/* Global styles already imported in main.js */
</style>