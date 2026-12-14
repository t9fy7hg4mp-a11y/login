<script setup>
import { ref, computed, watch, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useAuthStore } from '../stores/auth'
import Icons from '../components/Icons.vue'

const router = useRouter()
const route = useRoute()
const auth = useAuthStore()

const selectedRole = ref(route.query.role || 'staff')
const email = ref('')
const password = ref('')
const rememberMe = ref(false)
const showPassword = ref(false)
const isSubmitting = ref(false)
const errors = ref({})
const loginSuccess = ref(false)

const roleOptions = [
  { value: 'admin', label: 'Administrator', description: 'Full system access, user management, reports', icon: 'dashboard' },
  { value: 'staff', label: 'Staff Member', description: 'Leave, attendance, documents, profile', icon: 'overview' },
  { value: 'student', label: 'Student', description: 'Classes, attendance, grades, assignments', icon: 'hub' },
]

const currentRoleOption = computed(() => roleOptions.find(r => r.value === selectedRole.value))

function validateForm() {
  errors.value = {}
  let valid = true

  if (!email.value.trim()) {
    errors.value.email = 'Email is required'
    valid = false
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
    errors.value.email = 'Enter a valid email address'
    valid = false
  }

  if (!password.value) {
    errors.value.password = 'Password is required'
    valid = false
  } else if (password.value.length < 6) {
    errors.value.password = 'Password must be at least 6 characters'
    valid = false
  }

  return valid
}

async function handleSubmit() {
  if (!validateForm()) return

  isSubmitting.value = true

  const result = await auth.login({
    email: email.value.trim(),
    password: password.value,
    role: selectedRole.value,
  })

  if (result.success) {
    loginSuccess.value = true
    await new Promise(resolve => setTimeout(resolve, 800))

    const redirectMap = {
      admin: '/admin',
      staff: '/dashboard',
      student: '/student',
    }

    router.push(redirectMap[selectedRole.value] || '/dashboard')
  }

  isSubmitting.value = false
}

function handleRoleChange(role) {
  selectedRole.value = role
  email.value = ''
  password.value = ''
  errors.value = {}
  loginSuccess.value = false
}

watch(() => route.query.role, (newRole) => {
  if (newRole && roleOptions.some(r => r.value === newRole)) {
    selectedRole.value = newRole
  }
})
</script>

<template>
  <div class="login-page">
    <div class="air" aria-hidden="true" />

    <div class="container">
      <div class="login__card stock crop" style="max-width: 480px; margin: 0 auto; padding: var(--space-3xl); border-radius: var(--radius-card);">
        <!-- Role Selector -->
        <div class="login__role-selector" style="margin-bottom: var(--space-xl);" role="radiogroup" aria-label="Select your role">
          <div class="login__role-label label" style="margin-bottom: var(--space-md); display: block;">I'm signing in as</div>

          <div class="login__role-options" style="display: grid; grid-template-columns: repeat(3, 1fr); gap: var(--space-md);">
            <label v-for="role in roleOptions" :key="role.value" class="login__role-option stock" :class="{ 'login__role-option--selected': selectedRole === role.value }" style="display: flex; flex-direction: column; align-items: center; gap: var(--space-sm); padding: var(--space-lg) var(--space-md); border-radius: var(--radius-pill); cursor: pointer; transition: all var(--dur-short) var(--ease-out); border: var(--rule-hair) solid var(--color-rule);" @click="handleRoleChange(role.value)">
              <input type="radio" :value="role.value" v-model="selectedRole" class="visually-hidden" :aria-label="`Sign in as ${role.label}`" />
              <div class="login__role-icon" style="width: 40px; height: 40px; display: flex; align-items: center; justify-content: center; background: var(--color-paper-2); border-radius: var(--radius-pill); color: var(--color-accent);">
                <component :is="`Icon${role.icon.charAt(0).toUpperCase() + role.icon.slice(1)}`" />
              </div>
              <span class="login__role-name" style="font: 500 var(--text-sm)/1 var(--font-body); color: var(--color-ink);">{{ role.label }}</span>
              <span class="login__role-desc caption" style="text-align: center;">{{ role.description }}</span>
            </label>
          </div>
        </div>

        <!-- Login Form -->
        <form @submit.prevent="handleSubmit" class="login__form" novalidate>
          <div class="field" style="margin-bottom: var(--space-lg);">
            <label for="email" class="field__label">Email address</label>
            <input
              id="email"
              type="email"
              v-model="email"
              class="field__input"
              :class="{ 'field__input--error': errors.email }"
              :disabled="isSubmitting"
              :aria-invalid="!!errors.email"
              :aria-describedby="errors.email ? 'email-error' : undefined"
              placeholder="you@company.com"
              autocomplete="email"
              @blur="validateForm"
            />
            <p v-if="errors.email" id="email-error" class="caption" style="color: var(--stain-1); margin-top: var(--space-xs);">{{ errors.email }}</p>
          </div>

          <div class="field" style="margin-bottom: var(--space-md); position: relative;">
            <label for="password" class="field__label">Password</label>
            <div style="position: relative;">
              <input
                id="password"
                :type="showPassword ? 'text' : 'password'"
                v-model="password"
                class="field__input"
                :class="{ 'field__input--error': errors.password }"
                :disabled="isSubmitting"
                :aria-invalid="!!errors.password"
                :aria-describedby="errors.password ? 'password-error' : undefined"
                placeholder="••••••••"
                autocomplete="current-password"
                style="padding-right: 52px;"
                @blur="validateForm"
              />
              <button
                type="button"
                @click="showPassword = !showPassword"
                class="login__toggle-password"
                style="position: absolute; right: var(--space-md); top: 50%; transform: translateY(-50%); border: none; background: transparent; color: var(--color-muted); cursor: pointer; padding: var(--space-xs); display: flex; align-items: center; justify-content: center;"
                :aria-label="showPassword ? 'Hide password' : 'Show password'"
                :aria-pressed="showPassword"
              >
                <svg v-if="!showPassword" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" /><circle cx="12" cy="12" r="3" /></svg>
                <svg v-else width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19M1 1l22 22" /></svg>
              </button>
            </div>
            <p v-if="errors.password" id="password-error" class="caption" style="color: var(--stain-1); margin-top: var(--space-xs);">{{ errors.password }}</p>
          </div>

          <div class="login__options" style="display: flex; align-items: center; justify-content: space-between; margin-bottom: var(--space-xl);">
            <label class="login__checkbox" style="display: flex; align-items: center; gap: var(--space-sm); cursor: pointer;">
              <input type="checkbox" v-model="rememberMe" class="visually-hidden" style="position: absolute;" />
              <span class="login__checkbox-box" style="width: 20px; height: 20px; border: var(--rule-hair) solid var(--color-rule); border-radius: 4px; display: flex; align-items: center; justify-content: center; transition: all var(--dur-micro) var(--ease-out);" :style="{ background: rememberMe ? 'var(--color-accent)' : 'transparent', borderColor: rememberMe ? 'var(--color-accent)' : 'var(--color-rule)' }">
                <svg v-if="rememberMe" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" aria-hidden="true"><polyline points="20 6 9 17 4 12" /></svg>
              </span>
              <span class="caption" style="color: var(--color-ink-2);">Remember me</span>
            </label>

            <a href="#" class="login__forgot" style="font: var(--text-sm)/1 var(--font-body); color: var(--color-accent); border-bottom: 1px solid var(--color-accent);" @click.prevent>Forgot password?</a>
          </div>

          <button
            type="submit"
            class="btn btn--primary login__submit"
            :disabled="isSubmitting"
            style="width: 100%; min-height: 56px;"
          >
            <span v-if="isSubmitting" style="display: flex; align-items: center; justify-content: center; gap: var(--space-sm);">
              <svg class="login__spinner" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true" style="animation: spin 1s linear infinite;"><circle cx="12" cy="12" r="10" stroke-opacity="0.25" /><path d="M12 2a10 10 0 0 1 10 10" stroke-linecap="round" /></svg>
              Signing in...
            </span>
            <span v-else>Sign in to {{ currentRoleOption?.label }}</span>
          </button>
        </form>

        <!-- Success State -->
        <div v-if="loginSuccess" class="login__success" style="text-align: center; padding: var(--space-xl); animation: fadeIn var(--dur-short) var(--ease-out);">
          <div class="login__success-icon" style="width: 64px; height: 64px; border-radius: 50%; background: var(--color-accent); color: var(--color-accent-ink); display: flex; align-items: center; justify-content: center; margin: 0 auto var(--space-lg);">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><polyline points="20 6 9 17 4 12" /></svg>
          </div>
          <h3 style="font: var(--display-weight) var(--text-2xl)/1.2 var(--font-display); color: var(--color-ink); margin-bottom: var(--space-sm);">Welcome back!</h3>
          <p class="caption" style="color: var(--color-muted);">Redirecting to your {{ currentRoleOption?.label.toLowerCase() }} dashboard…</p>
        </div>

        <!-- Demo Credentials -->
        <div class="login__demo" style="margin-top: var(--space-2xl); padding: var(--space-lg); background: var(--color-paper-2); border-radius: var(--radius-pill); border: var(--rule-hair) solid var(--color-rule);">
          <p class="label" style="margin-bottom: var(--space-sm); text-align: center;">Demo credentials</p>
          <div class="login__demo-grid" style="display: grid; grid-template-columns: repeat(3, 1fr); gap: var(--space-md); font-size: var(--text-sm);">
            <div v-for="role in roleOptions" :key="role.value" class="login__demo-item" style="padding: var(--space-md); background: var(--color-paper); border-radius: var(--radius-pill); border: var(--rule-hair) solid var(--color-rule);">
              <div style="font: 500 var(--text-sm)/1 var(--font-body); color: var(--color-ink); margin-bottom: var(--space-xs);">{{ role.label }}</div>
              <div class="caption" style="color: var(--color-muted);">demo@hrplatform.com</div>
              <div class="caption" style="color: var(--color-muted);">password123</div>
            </div>
          </div>
        </div>
      </div>

      <p class="login__footer" style="text-align: center; margin-top: var(--space-xl); color: var(--color-muted); font-size: var(--text-sm);">
        New to HR Platform? <a href="/#features" style="color: var(--color-accent); border-bottom-color: var(--color-accent);">Start a free trial</a>
      </p>
    </div>
  </div>
</template>

<style scoped>
@keyframes spin {
  to { transform: rotate(360deg); }
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: translateY(0); }
}

.login-page {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: var(--space-2xl) var(--container-padding);
}

.login__role-option {
  border: var(--rule-hair) solid var(--color-rule) !important;
}

.login__role-option--selected {
  border-color: var(--color-accent) !important;
  box-shadow: inset 0 0 0 2px var(--color-accent);
  background: var(--color-accent-soft);
}

.login__role-option:hover:not(.login__role-option--selected) {
  background: var(--color-paper-2);
}

.login__checkbox-box {
  flex-shrink: 0;
}

.login__toggle-password:hover {
  color: var(--color-ink);
}

.login__submit:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.field__input--error {
  border-color: var(--stain-1) !important;
}

.field__input--error:focus {
  box-shadow: 0 0 0 3px color-mix(in oklab, var(--stain-1) 20%, transparent) !important;
}

@media (max-width: 640px) {
  .login__role-options {
    grid-template-columns: 1fr !important;
  }

  .login__demo-grid {
    grid-template-columns: 1fr !important;
  }

  .login__card {
    padding: var(--space-xl) !important;
  }
}
</style>