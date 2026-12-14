<script setup>
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'

const router = useRouter()
const auth = useAuthStore()

function goLogin(role = 'staff') {
  router.push({ path: '/login', query: { role } })
}
</script>

<template>
  <div class="public-layout">
    <!-- Air texture background -->
    <div class="air" aria-hidden="true" />

    <!-- Navigation -->
    <nav class="nav" role="navigation" aria-label="Main navigation">
      <a href="/" class="nav__wordmark" aria-label="HR Platform Home">
        HR Platform
      </a>
      <div class="nav__actions">
        <button class="btn" @click="goLogin('staff')">Staff Login</button>
        <button class="btn btn--primary" @click="goLogin('admin')">Admin Portal</button>
        <button class="btn" @click="goLogin('student')">Student Access</button>
      </div>
    </nav>

    <!-- Main content -->
    <main id="main-content" role="main">
      <slot />
    </main>

    <!-- Footer -->
    <footer class="footer" role="contentinfo">
      <div class="container">
        <p class="footer__wordmark">HR Platform</p>
        <nav class="footer__links" aria-label="Footer navigation">
          <a href="/">Features</a>
          <a href="/">Pricing</a>
          <a href="/">Documentation</a>
          <a href="/">Security</a>
          <a href="/">Privacy</a>
          <a href="/">Terms</a>
          <a href="/">Contact</a>
        </nav>
        <p class="caption" style="margin-top: var(--space-xl); color: var(--color-muted);">
          © 2025 HR Platform. Crafted with care for modern teams.
        </p>
      </div>
    </footer>
  </div>
</template>

<style scoped>
.public-layout {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.public-layout main {
  flex: 1;
  display: flex;
  flex-direction: column;
}
</style>