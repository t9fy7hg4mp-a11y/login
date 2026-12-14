<script setup>
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'

const router = useRouter()
const auth = useAuthStore()

function goHome() {
  router.push('/')
}
</script>

<template>
  <div class="auth-layout">
    <div class="air" aria-hidden="true" />

    <nav class="nav" role="navigation" aria-label="Auth navigation">
      <a href="/" class="nav__wordmark" @click.prevent="goHome" aria-label="Back to home">
        HR Platform
      </a>
      <div class="nav__actions">
        <span class="caption" style="color: var(--color-muted);">
          Secure access for your team
        </span>
      </div>
    </nav>

    <main id="main-content" role="main" class="auth-main">
      <slot />
    </main>

    <footer class="footer" role="contentinfo">
      <div class="container">
        <nav class="footer__links" aria-label="Footer navigation">
          <a href="/">Privacy</a>
          <a href="/">Terms</a>
          <a href="/">Security</a>
          <a href="/">Help</a>
        </nav>
        <p class="caption" style="margin-top: var(--space-xl); color: var(--color-muted);">
          © 2025 HR Platform. All rights reserved.
        </p>
      </div>
    </footer>
  </div>
</template>

<style scoped>
.auth-layout {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.auth-main {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: var(--space-2xl) var(--container-padding);
}
</style>