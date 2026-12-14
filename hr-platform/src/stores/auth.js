import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useAuthStore = defineStore('auth', () => {
  const user = ref(null)
  const token = ref(localStorage.getItem('auth_token') || null)
  const isLoading = ref(false)
  const error = ref(null)

  const isAuthenticated = computed(() => !!token.value && !!user.value)
  const userRole = computed(() => user.value?.role || null)
  const userName = computed(() => user.value?.name || 'User')

  // Mock user data for different roles
  const mockUsers = {
    admin: {
      id: 1,
      name: 'Alexandra Chen',
      email: 'admin@hrplatform.com',
      role: 'admin',
      avatar: null,
      department: 'Operations',
      permissions: ['all'],
    },
    staff: {
      id: 2,
      name: 'Marcus Johnson',
      email: 'marcus@hrplatform.com',
      role: 'staff',
      avatar: null,
      department: 'Engineering',
      permissions: ['leave', 'attendance', 'documents', 'profile'],
    },
    student: {
      id: 3,
      name: 'Sarah Mitchell',
      email: 'sarah@university.edu',
      role: 'student',
      avatar: null,
      department: 'Computer Science',
      studentId: 'CS2024-0452',
      permissions: ['classes', 'attendance', 'grades', 'assignments'],
    },
  }

  async function login(credentials) {
    isLoading.value = true
    error.value = null

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 800))

      const role = credentials.role || 'staff'
      const mockUser = mockUsers[role]

      if (!mockUser) {
        throw new Error('Invalid role')
      }

      // Simple validation
      if (!credentials.email || !credentials.password) {
        throw new Error('Email and password are required')
      }

      user.value = mockUser
      token.value = `mock-jwt-token-${role}-${Date.now()}`
      localStorage.setItem('auth_token', token.value)
      localStorage.setItem('auth_user', JSON.stringify(mockUser))

      return { success: true, user: mockUser }
    } catch (err) {
      error.value = err.message
      return { success: false, error: err.message }
    } finally {
      isLoading.value = false
    }
  }

  function logout() {
    user.value = null
    token.value = null
    localStorage.removeItem('auth_token')
    localStorage.removeItem('auth_user')
  }

  function initAuth() {
    const storedToken = localStorage.getItem('auth_token')
    const storedUser = localStorage.getItem('auth_user')

    if (storedToken && storedUser) {
      try {
        token.value = storedToken
        user.value = JSON.parse(storedUser)
      } catch {
        logout()
      }
    }
  }

  function updateProfile(updates) {
    if (user.value) {
      user.value = { ...user.value, ...updates }
      localStorage.setItem('auth_user', JSON.stringify(user.value))
    }
  }

  return {
    user,
    token,
    isLoading,
    error,
    isAuthenticated,
    userRole,
    userName,
    login,
    logout,
    initAuth,
    updateProfile,
  }
})