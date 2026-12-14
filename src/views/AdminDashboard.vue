<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'
import Icons from '../components/Icons.vue'

const router = useRouter()
const auth = useAuthStore()

// Mock admin data
const stats = ref([
  { label: 'Total Employees', value: '247', change: '+12%', trend: 'up', icon: 'users' },
  { label: 'Pending Leave', value: '23', change: '+5', trend: 'up', icon: 'leave' },
  { label: 'Clocked In Now', value: '189', change: '+3%', trend: 'up', icon: 'attendance' },
  { label: 'Open Incidents', value: '7', change: '-2', trend: 'down', icon: 'incidents' },
  { label: 'Payroll This Month', value: '$482K', change: '+2.1%', trend: 'up', icon: 'payroll' },
  { label: 'Storage Used', value: '67%', change: '+1%', trend: 'up', icon: 'documents' },
])

const recentLeaveRequests = ref([
  { id: 1, employee: 'Sarah Mitchell', department: 'Engineering', type: 'Annual', dates: 'Dec 20–24', days: 5, status: 'pending', submitted: '2 hours ago' },
  { id: 2, employee: 'James Ochieng', department: 'Design', type: 'Sick', dates: 'Dec 18', days: 1, status: 'pending', submitted: '5 hours ago' },
  { id: 3, employee: 'Carmen Ruiz', department: 'Sales', type: 'Annual', dates: 'Jan 6–17', days: 10, status: 'approved', submitted: '1 day ago' },
  { id: 4, employee: 'Alex Chen', department: 'Marketing', type: 'Personal', dates: 'Dec 23', days: 1, status: 'rejected', submitted: '2 days ago' },
  { id: 5, employee: 'Priya Sharma', department: 'Operations', type: 'Annual', dates: 'Feb 10–21', days: 10, status: 'pending', submitted: '3 days ago' },
])

const attendanceOverview = ref([
  { department: 'Engineering', total: 52, present: 48, remote: 3, absent: 1, late: 0 },
  { department: 'Design', total: 28, present: 25, remote: 2, absent: 1, late: 0 },
  { department: 'Sales', total: 35, present: 32, remote: 1, absent: 2, late: 1 },
  { department: 'Marketing', total: 22, present: 20, remote: 2, absent: 0, late: 0 },
  { department: 'Operations', total: 18, present: 17, remote: 0, absent: 1, late: 0 },
  { department: 'HR', total: 12, present: 11, remote: 1, absent: 0, late: 0 },
])

const openIncidents = ref([
  { id: 'INC-2024-0912', title: 'HVAC failure - Server room', severity: 'critical', assignee: 'Facilities', reported: '1 hour ago', status: 'investigating' },
  { id: 'INC-2024-0911', title: 'Phishing email reported', severity: 'high', assignee: 'IT Security', reported: '3 hours ago', status: 'investigating' },
  { id: 'INC-2024-0910', title: 'Broken elevator - Building B', severity: 'medium', assignee: 'Facilities', reported: '5 hours ago', status: 'assigned' },
  { id: 'INC-2024-0909', title: 'Laptop theft - Parking lot', severity: 'high', assignee: 'IT Security', reported: '1 day ago', status: 'investigating' },
  { id: 'INC-2024-0908', title: 'Ergonomic assessment request', severity: 'low', assignee: 'HR', reported: '2 days ago', status: 'pending' },
  { id: 'INC-2024-0907', title: 'Water leak - Floor 3 kitchen', severity: 'medium', assignee: 'Facilities', reported: '3 days ago', status: 'resolved' },
])

function getStatusClass(status) {
  const classes = {
    pending: 'status--pending',
    approved: 'status--approved',
    rejected: 'status--rejected',
    investigating: 'status--pending',
    assigned: 'status--pending',
    resolved: 'status--approved',
  }
  return classes[status] || ''
}

function getSeverityClass(severity) {
  const classes = {
    critical: 'severity--critical',
    high: 'severity--high',
    medium: 'severity--medium',
    low: 'severity--low',
  }
  return classes[severity] || ''
}

function formatCurrency(value) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0 }).format(value)
}
</script>

<template>
  <div class="admin-dashboard">
    <!-- Header -->
    <header class="admin-dashboard__header" style="margin-bottom: var(--space-xl); display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: var(--space-md);">
      <div>
        <h1 class="admin-dashboard__title">Admin Dashboard</h1>
        <p class="admin-dashboard__subtitle caption" style="color: var(--color-muted);">System overview and management actions</p>
      </div>
      <div class="admin-dashboard__actions" style="display: flex; gap: var(--space-md);">
        <button class="btn" @click="navigateTo('/admin/users')">Add Employee</button>
        <button class="btn btn--primary" @click="navigateTo('/admin/reports')">Generate Report</button>
      </div>
    </header>

    <!-- Stats Grid -->
    <section class="admin-dashboard__stats" aria-label="Key metrics" style="margin-bottom: var(--space-xl);">
      <div class="stats__grid" style="display: grid; grid-template-columns: repeat(6, 1fr); gap: var(--space-lg);">
        <article v-for="stat in stats" :key="stat.label" class="stat-card stock crop" style="padding: var(--space-lg); border-radius: var(--radius-card);">
          <div class="stat-card__header" style="display: flex; align-items: center; justify-content: space-between; margin-bottom: var(--space-md);">
            <span class="label">{{ stat.label }}</span>
            <component :is="`Icon${stat.icon.charAt(0).toUpperCase() + stat.icon.slice(1)}`" class="stat-card__icon" style="width: 24px; height: 24px; color: var(--color-accent);" />
          </div>
          <div class="stat-card__value" style="font: var(--display-weight) var(--text-3xl)/1 var(--font-display); color: var(--color-ink); margin-bottom: var(--space-xs);">{{ stat.value }}</div>
          <div class="stat-card__trend" :class="[`stat-card__trend--${stat.trend}`]" style="display: inline-flex; align-items: center; gap: var(--space-xs); font-size: var(--text-sm); font-weight: 500;" :style="{ color: stat.trend === 'up' ? 'oklch(41% 0.075 248)' : 'var(--stain-1)' }">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
              <polyline v-if="stat.trend === 'up'" points="18 15 12 9 6 15" />
              <polyline v-else points="6 9 12 15 18 9" />
            </svg>
            <span>{{ stat.change }}</span>
          </div>
        </article>
      </div>
    </section>

    <!-- Main Content -->
    <section class="admin-dashboard__main" style="display: grid; grid-template-columns: 2fr 1fr; gap: var(--space-xl);">
      <!-- Left Column -->
      <div class="admin-dashboard__left" style="display: flex; flex-direction: column; gap: var(--space-xl);">
        <!-- Leave Requests -->
        <article class="panel stock crop" style="padding: var(--space-lg); border-radius: var(--radius-card);">
          <header class="panel__header" style="display: flex; align-items: center; justify-content: space-between; margin-bottom: var(--space-lg); padding-bottom: var(--space-md); border-bottom: var(--rule-hair) solid var(--color-rule);">
            <h2 class="panel__title" style="font: var(--display-weight) var(--text-xl)/1 var(--font-display); color: var(--color-ink);">Recent Leave Requests</h2>
            <router-link to="/admin/leaves" class="panel__link caption" style="color: var(--color-accent); border-bottom: 1px solid var(--color-accent);">View all</router-link>
          </header>
          <div class="table-container" style="overflow-x: auto;">
            <table class="data-table" style="width: 100%; border-collapse: collapse; font-size: var(--text-sm);">
              <thead>
                <tr style="border-bottom: var(--rule-head) solid var(--color-ink);">
                  <th style="text-align: left; padding: var(--space-md); font: var(--serif-small) var(--text-sm)/1 var(--font-display); color: var(--color-ink);">Employee</th>
                  <th style="text-align: left; padding: var(--space-md); font: var(--serif-small) var(--text-sm)/1 var(--font-display); color: var(--color-ink);">Department</th>
                  <th style="text-align: left; padding: var(--space-md); font: var(--serif-small) var(--text-sm)/1 var(--font-display); color: var(--color-ink);">Type</th>
                  <th style="text-align: left; padding: var(--space-md); font: var(--serif-small) var(--text-sm)/1 var(--font-display); color: var(--color-ink);">Dates</th>
                  <th style="text-align: center; padding: var(--space-md); font: var(--serif-small) var(--text-sm)/1 var(--font-display); color: var(--color-ink);">Days</th>
                  <th style="text-align: left; padding: var(--space-md); font: var(--serif-small) var(--text-sm)/1 var(--font-display); color: var(--color-ink);">Status</th>
                  <th style="text-align: left; padding: var(--space-md); font: var(--serif-small) var(--text-sm)/1 var(--font-display); color: var(--color-ink);">Submitted</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="req in recentLeaveRequests" :key="req.id" style="border-bottom: var(--rule-hair) solid var(--color-rule); transition: background var(--dur-micro) var(--ease-out);" @mouseenter="hoveredRow = req.id" @mouseleave="hoveredRow = null" :style="{ background: hoveredRow === req.id ? 'var(--color-paper-2)' : 'transparent' }">
                  <td style="padding: var(--space-md);">
                    <div style="display: flex; align-items: center; gap: var(--space-md);">
                      <div class="avatar" style="width: 36px; height: 36px; border-radius: 50%; background: var(--color-accent); color: var(--color-accent-ink); display: flex; align-items: center; justify-content: center; font: 500 var(--text-sm)/1 var(--font-display);">{{ req.employee.charAt(0) }}</div>
                      <div>
                        <div style="font: 500 var(--text-sm)/1.3 var(--font-body); color: var(--color-ink);">{{ req.employee }}</div>
                      </div>
                    </div>
                  </td>
                  <td style="padding: var(--space.md); color: var(--color-ink-2);">{{ req.department }}</td>
                  <td style="padding: var(--space.md); color: var(--color-ink-2);">{{ req.type }}</td>
                  <td style="padding: var(--space.md); color: var(--color-ink-2);">{{ req.dates }}</td>
                  <td style="padding: var(--space.md); text-align: center; color: var(--color-ink);">{{ req.days }}</td>
                  <td style="padding: var(--space.md);">
                    <span class="status-badge" :class="getStatusClass(req.status)" style="display: inline-flex; align-items: center; padding: var(--space-xs) var(--space-sm); border-radius: var(--radius-pill); font: 500 var(--text-xs)/1 var(--font-body); text-transform: capitalize;">
                      {{ req.status }}
                    </span>
                  </td>
                  <td style="padding: var(--space.md); color: var(--color-muted);">{{ req.submitted }}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </article>

        <!-- Attendance Overview -->
        <article class="panel stock crop" style="padding: var(--space-lg); border-radius: var(--radius-card);">
          <header class="panel__header" style="display: flex; align-items: center; justify-content: space-between; margin-bottom: var(--space-lg); padding-bottom: var(--space-md); border-bottom: var(--rule-hair) solid var(--color-rule);">
            <h2 class="panel__title" style="font: var(--display-weight) var(--text-xl)/1 var(--font-display); color: var(--color-ink);">Today's Attendance by Department</h2>
            <router-link to="/admin/attendance" class="panel__link caption" style="color: var(--color-accent); border-bottom: 1px solid var(--color-accent);">View all</router-link>
          </header>
          <div class="table-container" style="overflow-x: auto;">
            <table class="data-table" style="width: 100%; border-collapse: collapse; font-size: var(--text-sm);">
              <thead>
                <tr style="border-bottom: var(--rule-head) solid var(--color-ink);">
                  <th style="text-align: left; padding: var(--space.md); font: var(--serif-small) var(--text-sm)/1 var(--font-display); color: var(--color-ink);">Department</th>
                  <th style="text-align: center; padding: var(--space.md); font: var(--serif-small) var(--text-sm)/1 var(--font-display); color: var(--color-ink);">Total</th>
                  <th style="text-align: center; padding: var(--space.md); font: var(--serif-small) var(--text-sm)/1 var(--font-display); color: var(--color-ink);">Present</th>
                  <th style="text-align: center; padding: var(--space.md); font: var(--serif-small) var(--text-sm)/1 var(--font-display); color: var(--color-ink);">Remote</th>
                  <th style="text-align: center; padding: var(--space.md); font: var(--serif-small) var(--text-sm)/1 var(--font-display); color: var(--color-ink);">Absent</th>
                  <th style="text-align: center; padding: var(--space.md); font: var(--serif-small) var(--text-sm)/1 var(--font-display); color: var(--color-ink);">Late</th>
                  <th style="text-align: center; padding: var(--space.md); font: var(--serif-small) var(--text-sm)/1 var(--font-display); color: var(--color-ink);">Rate</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="dept in attendanceOverview" :key="dept.department" style="border-bottom: var(--rule-hair) solid var(--color-rule);" @mouseenter="hoveredRow = dept.department" @mouseleave="hoveredRow = null" :style="{ background: hoveredRow === dept.department ? 'var(--color-paper-2)' : 'transparent' }">
                  <td style="padding: var(--space.md); font: 500 var(--text-sm)/1 var(--font-body); color: var(--color-ink);">{{ dept.department }}</td>
                  <td style="padding: var(--space.md); text-align: center; color: var(--color-ink-2);">{{ dept.total }}</td>
                  <td style="padding: var(--space.md); text-align: center; color: var(--color-accent); font-weight: 500;">{{ dept.present }}</td>
                  <td style="padding: var(--space.md); text-align: center; color: var(--color-muted);">{{ dept.remote }}</td>
                  <td style="padding: var(--space.md); text-align: center; color: var(--stain-1);">{{ dept.absent }}</td>
                  <td style="padding: var(--space.md); text-align: center; color: var(--stain-1);">{{ dept.late }}</td>
                  <td style="padding: var(--space.md); text-align: center; font: var(--text-sm)/1 var(--font-outlier); color: var(--color-ink);">{{ Math.round((dept.present / dept.total) * 100) }}%</td>
                </tr>
              </tbody>
            </table>
          </div>
        </article>
      </div>

      <!-- Right Column -->
      <div class="admin-dashboard__right" style="display: flex; flex-direction: column; gap: var(--space-xl);">
        <!-- Open Incidents -->
        <article class="panel stock crop" style="padding: var(--space-lg); border-radius: var(--radius-card);">
          <header class="panel__header" style="display: flex; align-items: center; justify-content: space-between; margin-bottom: var(--space-lg); padding-bottom: var(--space-md); border-bottom: var(--rule-hair) solid var(--color-rule);">
            <h2 class="panel__title" style="font: var(--display-weight) var(--text-xl)/1 var(--font-display); color: var(--color-ink);">Open Incidents</h2>
            <router-link to="/admin/incidents" class="panel__link caption" style="color: var(--color-accent); border-bottom: 1px solid var(--color-accent);">View all</router-link>
          </header>
          <div class="incidents-list" style="display: flex; flex-direction: column; gap: var(--space-md);">
            <div v-for="inc in openIncidents" :key="inc.id" class="incident-item" @mouseenter="hoveredIncident = inc.id" @mouseleave="hoveredIncident = null" :style="{
              padding: 'var(--space-md)',
              background: hoveredIncident === inc.id ? 'var(--color-paper-3)' : 'var(--color-paper-2)',
              borderRadius: 'var(--radius-pill)',
              borderLeft: '3px solid',
              borderLeftColor: inc.severity === 'critical' ? 'var(--stain-1)' : inc.severity === 'high' ? 'var(--color-accent)' : inc.severity === 'medium' ? 'var(--stain-3)' : 'var(--color-muted)'
            }">
              <div class="incident-item__header" style="display: flex; align-items: flex-start; justify-content: space-between; margin-bottom: var(--space-xs);">
                <h3 class="incident-item__title" style="font: var(--serif-small) var(--text-base)/1.3 var(--font-display); color: var(--color-ink);">{{ inc.title }}</h3>
                <span class="incident-item__id caption" style="color: var(--color-muted); font-family: var(--font-outlier);">{{ inc.id }}</span>
              </div>
              <div class="incident-item__meta" style="display: flex; flex-wrap: wrap; gap: var(--space-md); font-size: var(--text-xs);">
                <span class="severity-badge" :class="getSeverityClass(inc.severity)" style="display: inline-flex; align-items: center; padding: var(--space-xs) var(--space-sm); border-radius: var(--radius-pill); font: 500 var(--text-xs)/1 var(--font-body); text-transform: capitalize;">
                  {{ inc.severity }}
                </span>
                <span class="incident-item__assignee" style="color: var(--color-muted);">Assigned: {{ inc.assignee }}</span>
                <span class="incident-item__time" style="color: var(--color-muted);">{{ inc.reported }}</span>
              </div>
              <div class="incident-item__status" style="margin-top: var(--space-sm);">
                <span class="status-badge" :class="getStatusClass(inc.status)" style="display: inline-flex; align-items: center; padding: var(--space-xs) var(--space-sm); border-radius: var(--radius-pill); font: 500 var(--text-xs)/1 var(--font-body); text-transform: capitalize;">
                  {{ inc.status }}
                </span>
              </div>
            </div>
          </div>
        </article>

        <!-- Quick Stats Summary -->
        <article class="panel stock crop" style="padding: var(--space-lg); border-radius: var(--radius-card);">
          <header class="panel__header" style="display: flex; align-items: center; justify-content: space-between; margin-bottom: var(--space-lg); padding-bottom: var(--space-md); border-bottom: var(--rule-hair) solid var(--color-rule);">
            <h2 class="panel__title" style="font: var(--display-weight) var(--text-xl)/1 var(--font-display); color: var(--color-ink);">System Health</h2>
          </header>
          <div class="health-grid" style="display: grid; grid-template-columns: repeat(2, 1fr); gap: var(--space-md);">
            <div class="health-item" style="padding: var(--space-md); background: var(--color-paper-2); border-radius: var(--radius-pill);">
              <div class="health-item__label caption" style="color: var(--color-muted); margin-bottom: var(--space-xs);">API Uptime</div>
              <div class="health-item__value" style="font: var(--display-weight) var(--text-2xl)/1 var(--font-display); color: var(--color-accent);">99.99%</div>
            </div>
            <div class="health-item" style="padding: var(--space-md); background: var(--color-paper-2); border-radius: var(--radius-pill);">
              <div class="health-item__label caption" style="color: var(--color-muted); margin-bottom: var(--space-xs);">Avg Response</div>
              <div class="health-item__value" style="font: var(--display-weight) var(--text-2xl)/1 var(--font-display); color: var(--color-ink);">142ms</div>
            </div>
            <div class="health-item" style="padding: var(--space-md); background: var(--color-paper-2); border-radius: var(--radius-pill);">
              <div class="health-item__label caption" style="color: var(--color-muted); margin-bottom: var(--space-xs);">Active Sessions</div>
              <div class="health-item__value" style="font: var(--display-weight) var(--text-2xl)/1 var(--font-display); color: var(--color-ink);">1,247</div>
            </div>
            <div class="health-item" style="padding: var(--space-md); background: var(--color-paper-2); border-radius: var(--radius-pill);">
              <div class="health-item__label caption" style="color: var(--color-muted); margin-bottom: var(--space-xs);">Error Rate</div>
              <div class="health-item__value" style="font: var(--display-weight) var(--text-2xl)/1 var(--font-display); color: var(--stain-1);">0.02%</div>
            </div>
          </div>
        </article>
      </div>
    </section>
  </div>
</template>

<script>
export default {
  data() {
    return {
      hoveredRow: null,
      hoveredIncident: null,
    }
  },
  methods: {
    getStatusClass,
    getSeverityClass,
    navigateTo(path) {
      this.$router.push(path)
    }
  }
}
</script>

<style scoped>
@media (max-width: 1200px) {
  .stats__grid {
    grid-template-columns: repeat(3, 1fr) !important;
  }

  .admin-dashboard__main {
    grid-template-columns: 1fr !important;
  }
}

@media (max-width: 768px) {
  .stats__grid {
    grid-template-columns: repeat(2, 1fr) !important;
  }

  .health-grid {
    grid-template-columns: 1fr !important;
  }

  .admin-dashboard__header {
    flex-direction: column;
    align-items: flex-start;
  }
}

@media (max-width: 480px) {
  .stats__grid {
    grid-template-columns: 1fr !important;
  }

  .data-table th,
  .data-table td {
    padding: var(--space-sm) !important;
    font-size: var(--text-xs) !important;
  }
}

.data-table th,
.data-table td {
  white-space: nowrap;
}

.status-badge {
  background: var(--color-paper-2);
  color: var(--color-ink);
}

.status--pending {
  background: var(--color-accent-soft);
  color: var(--color-accent);
}

.status--approved {
  background: oklch(89% 0.035 130);
  color: oklch(35% 0.15 130);
}

.status--rejected {
  background: oklch(89% 0.035 15);
  color: oklch(55% 0.15 15);
}

.severity-badge {
  background: var(--color-paper-2);
  color: var(--color-ink);
}

.severity--critical {
  background: oklch(89% 0.035 15);
  color: oklch(55% 0.15 15);
}

.severity--high {
  background: var(--color-accent-soft);
  color: var(--color-accent);
}

.severity--medium {
  background: oklch(89% 0.035 58);
  color: oklch(55% 0.15 58);
}

.severity--low {
  background: var(--color-paper-3);
  color: var(--color-muted);
}
</style>