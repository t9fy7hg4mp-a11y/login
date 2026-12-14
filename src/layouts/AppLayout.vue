<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useAuthStore } from '../stores/auth'

const router = useRouter()
const route = useRoute()
const auth = useAuthStore()

const sidebarOpen = ref(false)
const userMenuOpen = ref(false)

const navigation = computed(() => {
  const base = [
    { path: '/dashboard', label: 'Overview', icon: 'overview' },
    { path: '/dashboard/leave', label: 'Leave', icon: 'leave' },
    { path: '/dashboard/attendance', label: 'Attendance', icon: 'attendance' },
    { path: '/dashboard/documents', label: 'Documents', icon: 'documents' },
    { path: '/dashboard/incidents', label: 'Incidents', icon: 'incidents' },
    { path: '/dashboard/team', label: 'Team', icon: 'team' },
    { path: '/dashboard/profile', label: 'Profile', icon: 'profile' },
  ]

  if (auth.user?.role === 'admin') {
    return [
      { path: '/admin', label: 'Admin Dashboard', icon: 'dashboard' },
      { path: '/admin/users', label: 'User Management', icon: 'users' },
      { path: '/admin/leaves', label: 'Leave Requests', icon: 'leave' },
      { path: '/admin/attendance', label: 'Attendance Logs', icon: 'attendance' },
      { path: '/admin/payroll', label: 'Payroll', icon: 'payroll' },
      { path: '/admin/reports', label: 'Reports', icon: 'reports' },
      { path: '/admin/settings', label: 'Settings', icon: 'settings' },
    ]
  }

  if (auth.user?.role === 'student') {
    return [
      { path: '/student', label: 'Student Hub', icon: 'hub' },
      { path: '/student/classes', label: 'My Classes', icon: 'classes' },
      { path: '/student/attendance', label: 'Attendance', icon: 'attendance' },
      { path: '/student/grades', label: 'Grades', icon: 'grades' },
      { path: '/student/assignments', label: 'Assignments', icon: 'assignments' },
      { path: '/student/profile', label: 'Profile', icon: 'profile' },
    ]
  }

  return base
})

const isActive = (path) => route.path.startsWith(path)

function logout() {
  auth.logout()
  router.push('/')
}

function toggleSidebar() {
  sidebarOpen.value = !sidebarOpen.value
}
</script>

<template>
  <div class="app-layout">
    <div class="air" aria-hidden="true" />

    <!-- Mobile sidebar overlay -->
    <div
      class="sidebar-overlay"
      :class="{ 'sidebar-overlay--open': sidebarOpen }"
      @click="sidebarOpen = false"
      aria-hidden="true"
    />

    <!-- Sidebar -->
    <aside
      class="sidebar"
      :class="{ 'sidebar--open': sidebarOpen }"
      role="navigation"
      aria-label="Main navigation"
    >
      <div class="sidebar__header">
        <a href="#" class="sidebar__wordmark" @click.prevent>
          HR Platform
        </a>
        <button
          class="sidebar__close"
          @click="sidebarOpen = false"
          aria-label="Close navigation"
          v-if="sidebarOpen"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>
      </div>

      <nav class="sidebar__nav">
        <ul class="sidebar__list" role="list">
          <li v-for="item in navigation" :key="item.path" class="sidebar__item">
            <router-link
              :to="item.path"
              class="sidebar__link"
              :class="{ 'sidebar__link--active': isActive(item.path) }"
              @click="sidebarOpen = false"
            >
              <span class="sidebar__icon" aria-hidden="true">
                <component :is="`Icon${item.icon.charAt(0).toUpperCase() + item.icon.slice(1)}`" />
              </span>
              <span class="sidebar__label">{{ item.label }}</span>
            </router-link>
          </li>
        </ul>
      </nav>

      <div class="sidebar__footer">
        <div class="sidebar__user" @click="userMenuOpen = !userMenuOpen">
          <div class="sidebar__avatar" aria-hidden="true">
            {{ auth.user?.name?.charAt(0)?.toUpperCase() || 'U' }}
          </div>
          <div class="sidebar__user-info">
            <span class="sidebar__user-name">{{ auth.user?.name || 'User' }}</span>
            <span class="sidebar__user-role">{{ auth.user?.role || 'staff' }}</span>
          </div>
          <svg class="sidebar__chevron" :class="{ 'sidebar__chevron--open': userMenuOpen }" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </div>

        <div class="sidebar__dropdown" v-show="userMenuOpen" role="menu">
          <router-link to="/dashboard/profile" class="sidebar__dropdown-item" role="menuitem" @click="userMenuOpen = false">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></svg>
            Profile
          </router-link>
          <hr class="rule-hair" style="margin: var(--space-xs) 0;" />
          <button class="sidebar__dropdown-item sidebar__dropdown-item--danger" @click="logout" role="menuitem">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" /><polyline points="16 17 21 12 16 7" /><line x1="21" y1="12" x2="9" y2="12" /></svg>
            Sign out
          </button>
        </div>
      </div>
    </aside>

    <!-- Main content -->
    <div class="app-main">
      <header class="app-header" role="banner">
        <button class="app-header__menu" @click="toggleSidebar" aria-label="Open navigation" aria-expanded="false">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <line x1="3" y1="12" x2="21" y2="12" />
            <line x1="3" y1="6" x2="21" y2="6" />
            <line x1="3" y1="18" x2="21" y2="18" />
          </svg>
        </button>

        <h1 class="app-header__title">{{ pageTitle }}</h1>

        <div class="app-header__actions">
          <div class="app-header__search" role="search">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" /></svg>
            <input type="search" placeholder="Search..." class="field__input" style="border: none; background: transparent; padding: var(--space-xs); min-width: 200px;" />
          </div>

          <div class="app-header__notifications" role="button" aria-label="Notifications">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" /><path d="M13.73 21a2 2 0 0 1-3.46 0" /></svg>
            <span class="app-header__badge" aria-label="3 new notifications">3</span>
          </div>
        </div>
      </header>

      <main id="main-content" role="main" class="app-content">
        <slot />
      </main>
    </div>
  </div>
</template>

<script>
import { computed } from 'vue'

export default {
  computed: {
    pageTitle() {
      const titles = {
        '/dashboard': 'Overview',
        '/dashboard/leave': 'Leave Management',
        '/dashboard/attendance': 'Time Clock & Attendance',
        '/dashboard/documents': 'Document Workflow',
        '/dashboard/incidents': 'Incident Management',
        '/dashboard/team': 'Team Directory',
        '/dashboard/profile': 'My Profile',
        '/admin': 'Admin Dashboard',
        '/admin/users': 'User Management',
        '/admin/leaves': 'Leave Requests',
        '/admin/attendance': 'Attendance Logs',
        '/admin/payroll': 'Payroll',
        '/admin/reports': 'Reports & Analytics',
        '/admin/settings': 'System Settings',
        '/student': 'Student Hub',
        '/student/classes': 'My Classes',
        '/student/attendance': 'My Attendance',
        '/student/grades': 'Grades',
        '/student/assignments': 'Assignments',
        '/student/profile': 'My Profile',
      }
      return titles[this.$route.path] || 'Dashboard'
    }
  }
}
</script>

<style scoped>
.app-layout {
  min-height: 100vh;
  display: grid;
  grid-template-columns: 280px 1fr;
  grid-template-rows: auto 1fr;
}

/* Sidebar */
.sidebar {
  background: var(--color-paper);
  border-right: var(--rule-hair) solid var(--color-rule);
  display: flex;
  flex-direction: column;
  height: 100vh;
  position: fixed;
  left: 0;
  top: 0;
  width: 280px;
  z-index: 200;
  transform: translateX(-100%);
  transition: transform var(--dur-short) var(--ease-out);
}

.sidebar--open {
  transform: translateX(0);
}

.sidebar__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: var(--space-lg);
  border-bottom: var(--rule-hair) solid var(--color-rule);
}

.sidebar__wordmark {
  font: var(--display-weight) var(--text-xl)/1 var(--font-display);
  letter-spacing: var(--tracking-display);
  color: var(--color-ink);
}

.sidebar__close {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border: var(--rule-hair) solid var(--color-rule);
  border-radius: var(--radius-pill);
  background: transparent;
  color: var(--color-ink);
  cursor: pointer;
  transition: background-color var(--dur-micro) var(--ease-out);
}

.sidebar__close:hover {
  background: var(--color-paper-2);
}

.sidebar__nav {
  flex: 1;
  padding: var(--space-md);
  overflow-y: auto;
}

.sidebar__list {
  list-style: none;
  margin: 0;
  padding: 0;
}

.sidebar__item {
  margin-bottom: var(--space-xs);
}

.sidebar__link {
  display: flex;
  align-items: center;
  gap: var(--space-md);
  padding: var(--space-md);
  border-radius: var(--radius-pill);
  color: var(--color-ink-2);
  font: 500 var(--text-base)/1 var(--font-body);
  transition: background-color var(--dur-micro) var(--ease-out), color var(--dur-micro) var(--ease-out);
}

.sidebar__link:hover {
  background: var(--color-paper-2);
  color: var(--color-ink);
}

.sidebar__link--active {
  background: var(--color-paper-2);
  color: var(--color-accent);
  box-shadow: inset 3px 0 0 var(--color-accent);
}

.sidebar__icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 20px;
  height: 20px;
  flex-shrink: 0;
  color: var(--color-muted);
}

.sidebar__link--active .sidebar__icon {
  color: var(--color-accent);
}

.sidebar__footer {
  padding: var(--space-md);
  border-top: var(--rule-hair) solid var(--color-rule);
}

.sidebar__user {
  display: flex;
  align-items: center;
  gap: var(--space-md);
  padding: var(--space-sm);
  border-radius: var(--radius-pill);
  cursor: pointer;
  transition: background-color var(--dur-micro) var(--ease-out);
}

.sidebar__user:hover {
  background: var(--color-paper-2);
}

.sidebar__avatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: var(--color-accent);
  color: var(--color-accent-ink);
  display: flex;
  align-items: center;
  justify-content: center;
  font: 600 var(--text-lg)/1 var(--font-display);
}

.sidebar__user-info {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.sidebar__user-name {
  font: 500 var(--text-sm)/1.2 var(--font-body);
  color: var(--color-ink);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.sidebar__user-role {
  font: var(--text-xs)/1.2 var(--font-body);
  color: var(--color-muted);
  text-transform: capitalize;
}

.sidebar__chevron {
  color: var(--color-muted);
  transition: transform var(--dur-micro) var(--ease-out);
  flex-shrink: 0;
}

.sidebar__chevron--open {
  transform: rotate(180deg);
}

.sidebar__dropdown {
  margin-top: var(--space-sm);
  background: var(--color-card);
  border-radius: var(--radius-card);
  box-shadow: var(--shadow-card);
  overflow: hidden;
  animation: dropdown-in var(--dur-short) var(--ease-out);
}

@keyframes dropdown-in {
  from { opacity: 0; transform: translateY(-8px); }
  to { opacity: 1; transform: translateY(0); }
}

.sidebar__dropdown-item {
  display: flex;
  align-items: center;
  gap: var(--space-md);
  width: 100%;
  padding: var(--space-md) var(--space-lg);
  border: none;
  background: transparent;
  font: 500 var(--text-sm)/1 var(--font-body);
  color: var(--color-ink);
  cursor: pointer;
  text-align: left;
  transition: background-color var(--dur-micro) var(--ease-out);
}

.sidebar__dropdown-item:hover {
  background: var(--color-paper-2);
}

.sidebar__dropdown-item--danger {
  color: var(--stain-1);
}

/* Overlay */
.sidebar-overlay {
  position: fixed;
  inset: 0;
  background: oklch(0% 0 0 / 0.4);
  z-index: 150;
  opacity: 0;
  visibility: hidden;
  transition: opacity var(--dur-short) var(--ease-out), visibility var(--dur-short) var(--ease-out);
}

.sidebar-overlay--open {
  opacity: 1;
  visibility: visible;
}

/* Main area */
.app-main {
  grid-column: 2;
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  background: var(--color-paper);
}

.app-header {
  display: flex;
  align-items: center;
  gap: var(--space-lg);
  padding: var(--space-md) var(--space-xl);
  background: var(--color-paper);
  border-bottom: var(--rule-hair) solid var(--color-rule);
  position: sticky;
  top: 0;
  z-index: 100;
}

.app-header__menu {
  display: none;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  border: var(--rule-hair) solid var(--color-rule);
  border-radius: var(--radius-pill);
  background: transparent;
  color: var(--color-ink);
  cursor: pointer;
  transition: background-color var(--dur-micro) var(--ease-out);
}

.app-header__menu:hover {
  background: var(--color-paper-2);
}

.app-header__title {
  font: var(--display-weight) var(--text-2xl)/1 var(--font-display);
  letter-spacing: var(--tracking-display);
  color: var(--color-ink);
  flex: 1;
}

.app-header__actions {
  display: flex;
  align-items: center;
  gap: var(--space-md);
}

.app-header__search {
  position: relative;
  display: flex;
  align-items: center;
  gap: var(--space-sm);
  padding: 0 var(--space-md);
  background: var(--color-paper-2);
  border-radius: var(--radius-pill);
  border: var(--rule-hair) solid var(--color-rule);
}

.app-header__search:focus-within {
  border-color: var(--color-focus);
}

.app-header__search svg {
  color: var(--color-muted);
  flex-shrink: 0;
}

.app-header__notifications {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  border: var(--rule-hair) solid var(--color-rule);
  border-radius: var(--radius-pill);
  background: transparent;
  color: var(--color-ink);
  cursor: pointer;
  transition: background-color var(--dur-micro) var(--ease-out);
}

.app-header__notifications:hover {
  background: var(--color-paper-2);
}

.app-header__badge {
  position: absolute;
  top: 4px;
  right: 4px;
  min-width: 18px;
  height: 18px;
  padding: 0 5px;
  border-radius: 999px;
  background: var(--stain-1);
  color: white;
  font: 600 var(--text-xs)/18px var(--font-body);
  text-align: center;
}

.app-content {
  flex: 1;
  padding: var(--space-xl);
  overflow-y: auto;
}

/* Mobile */
@media (max-width: 1024px) {
  .app-layout {
    grid-template-columns: 1fr;
  }

  .sidebar {
    transform: translateX(-100%);
  }

  .sidebar--open {
    transform: translateX(0);
  }

  .app-header__menu {
    display: flex;
  }

  .app-main {
    grid-column: 1;
  }
}
</style>