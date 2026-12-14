<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'
import Icons from '../components/Icons.vue'

const router = useRouter()
const auth = useAuthStore()

// Mock data for dashboard
const leaveBalance = ref(24)
const leaveUsed = ref(12)
const leavePending = ref(2)

const clockStatus = ref('in')
const clockInTime = ref('08:42')
const clockDuration = ref('6h 18m')

const pendingApprovals = ref([
  { id: 1, type: 'leave', user: 'Sarah Mitchell', details: 'Annual leave • Dec 20–24', submitted: '2 hours ago', avatar: 'SM' },
  { id: 2, type: 'leave', user: 'James Ochieng', details: 'Sick leave • Dec 18', submitted: '5 hours ago', avatar: 'JO' },
  { id: 3, type: 'expense', user: 'Carmen Ruiz', details: 'Client dinner • $127.50', submitted: '1 day ago', avatar: 'CR' },
])

const recentActivity = ref([
  { id: 1, type: 'leave_approved', text: 'Your annual leave (Dec 20–24) was approved', time: '2 hours ago', color: 'oklch(41% 0.075 248)' },
  { id: 2, type: 'document', text: 'New document: Q4 Performance Review Template', time: '4 hours ago', color: 'oklch(66% 0.055 132)' },
  { id: 3, type: 'incident', text: 'Incident #INC-2024-0892 resolved by Facilities', time: '1 day ago', color: 'oklch(70% 0.075 14)' },
  { id: 4, type: 'team', text: 'Marcus Johnson joined the Engineering team', time: '2 days ago', color: 'oklch(60% 0.080 58)' },
])

const teamOnline = ref(18)
const teamTotal = ref(24)

const announcements = ref([
  { id: 1, title: 'Holiday Schedule 2025', body: 'Office closed Dec 24–Jan 1. Please plan leave accordingly.', date: 'Dec 10', read: false },
  { id: 2, title: 'New Expense Policy', body: 'Updated per-diem rates effective Jan 1. Review the changes.', date: 'Dec 5', read: true },
  { id: 3, title: 'Security Awareness Training', body: 'Mandatory training due by Jan 31. Access via Documents.', date: 'Nov 28', read: true },
])

const clockEvents = ref([
  { type: 'in', time: '08:42', label: 'First Clock-In' },
  { type: 'out', time: '12:30', label: 'Lunch Start' },
  { type: 'in', time: '13:15', label: 'Lunch End' },
])

function formatDuration(minutes) {
  const h = Math.floor(minutes / 60)
  const m = minutes % 60
  return `${h}h ${m}m`
}

function handleClockAction() {
  if (clockStatus.value === 'in') {
    clockStatus.value = 'out'
    clockInTime.value = '--:--'
    clockDuration.value = '--'
  } else {
    clockStatus.value = 'in'
    const now = new Date()
    clockInTime.value = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    clockEvents.value.push({ type: 'in', time: clockInTime.value, label: 'Clock-In' })
  }
}

function navigateTo(path) {
  router.push(path)
}
</script>

<template>
  <div class="dashboard">
    <!-- Welcome Header -->
    <header class="dashboard__header" style="margin-bottom: var(--space-xl);">
      <div class="dashboard__greeting">
        <h1 class="dashboard__title">Good morning, {{ auth.user?.name?.split(' ')[0] || 'Marcus' }}</h1>
        <p class="dashboard__subtitle caption" style="color: var(--color-muted);">Here's what's happening with your team today</p>
      </div>
      <div class="dashboard__date" style="text-align: right;">
        <time class="caption" :datetime="new Date().toISOString().split('T')[0]">{{ currentDate }}</time>
      </div>
    </header>

    <!-- Key Metrics Row -->
    <section class="dashboard__metrics" aria-label="Key metrics">
      <div class="metrics__grid" style="display: grid; grid-template-columns: repeat(4, 1fr); gap: var(--space-lg);">
        <!-- Leave Balance -->
        <article class="metric-card stock crop" style="padding: var(--space-lg); border-radius: var(--radius-card);">
          <div class="metric-card__header" style="display: flex; align-items: center; justify-content: space-between; margin-bottom: var(--space-md);">
            <span class="label">Leave Balance</span>
            <IconLeave class="metric-card__icon" style="width: 24px; height: 24px; color: var(--color-accent);" />
          </div>
          <div class="metric-card__value" style="font: var(--display-weight) var(--text-4xl)/1 var(--font-display); color: var(--color-ink); margin-bottom: var(--space-xs);">{{ leaveBalance }} days</div>
          <div class="metric-card__breakdown" style="display: flex; gap: var(--space-lg); font-size: var(--text-sm);">
            <span class="caption" style="color: var(--color-muted);">{{ leaveUsed }} used</span>
            <span class="caption" :style="{ color: leavePending > 0 ? 'var(--stain-1)' : 'var(--color-muted)' }">{{ leavePending }} pending</span>
          </div>
          <button class="btn" @click="navigateTo('/dashboard/leave')" style="margin-top: var(--space-md); width: 100%;">Request Leave</button>
        </article>

        <!-- Clock Status -->
        <article class="metric-card stock crop" :class="{ 'metric-card--active': clockStatus === 'in' }" style="padding: var(--space-lg); border-radius: var(--radius-card); position: relative;">
          <div class="metric-card__header" style="display: flex; align-items: center; justify-content: space-between; margin-bottom: var(--space-md);">
            <span class="label">Time Clock</span>
            <IconAttendance class="metric-card__icon" style="width: 24px; height: 24px; color: var(--color-accent);" />
          </div>
          <div class="metric-card__value" style="font: var(--display-weight) var(--text-4xl)/1 var(--font-display); color: var(--color-ink); margin-bottom: var(--space-xs);">
            {{ clockStatus === 'in' ? 'Clocked In' : 'Clocked Out' }}
          </div>
          <div class="metric-card__detail" style="font-size: var(--text-sm); color: var(--color-muted); margin-bottom: var(--space-md);">
            <template v-if="clockStatus === 'in'">
              Since {{ clockInTime }} · {{ clockDuration }}
            </template>
            <template v-else>
              Last session: 8h 42m
            </template>
          </div>
          <button
            class="btn"
            :class="clockStatus === 'in' ? 'btn--primary' : ''"
            @click="handleClockAction"
            style="width: 100%;"
          >
            {{ clockStatus === 'in' ? 'Clock Out' : 'Clock In' }}
          </button>
        </article>

        <!-- Pending Approvals -->
        <article class="metric-card stock crop" style="padding: var(--space-lg); border-radius: var(--radius-card);">
          <div class="metric-card__header" style="display: flex; align-items: center; justify-content: space-between; margin-bottom: var(--space-md);">
            <span class="label">Pending Approvals</span>
            <IconDocuments class="metric-card__icon" style="width: 24px; height: 24px; color: var(--color-accent);" />
          </div>
          <div class="metric-card__value" style="font: var(--display-weight) var(--text-4xl)/1 var(--font-display); color: var(--color-ink); margin-bottom: var(--space-xs);">{{ pendingApprovals.length }}</div>
          <div class="metric-card__detail" style="font-size: var(--text-sm); color: var(--color-muted); margin-bottom: var(--space-md);">
            {{ pendingApprovals.filter(a => a.type === 'leave').length }} leave · {{ pendingApprovals.filter(a => a.type === 'expense').length }} expense
          </div>
          <button class="btn" @click="navigateTo('/dashboard/documents')" style="width: 100%;">Review</button>
        </article>

        <!-- Team Status -->
        <article class="metric-card stock crop" style="padding: var(--space-lg); border-radius: var(--radius-card);">
          <div class="metric-card__header" style="display: flex; align-items: center; justify-content: space-between; margin-bottom: var(--space-md);">
            <span class="label">Team Online</span>
            <IconTeam class="metric-card__icon" style="width: 24px; height: 24px; color: var(--color-accent);" />
          </div>
          <div class="metric-card__value" style="font: var(--display-weight) var(--text-4xl)/1 var(--font-display); color: var(--color-ink); margin-bottom: var(--space-xs);">{{ teamOnline }}/{{ teamTotal }}</div>
          <div class="metric-card__detail" style="font-size: var(--text-sm); color: var(--color-muted); margin-bottom: var(--space-md);">
            {{ teamTotal - teamOnline }} offline
          </div>
          <button class="btn" @click="navigateTo('/dashboard/team')" style="width: 100%;">View Team</button>
        </article>
      </div>
    </section>

    <!-- Main Content Grid -->
    <section class="dashboard__main" style="display: grid; grid-template-columns: 2fr 1fr; gap: var(--space-xl);">
      <!-- Left Column -->
      <div class="dashboard__left">
        <!-- Recent Activity -->
        <article class="panel stock crop" style="padding: var(--space-lg); border-radius: var(--radius-card); margin-bottom: var(--space-xl);">
          <header class="panel__header" style="display: flex; align-items: center; justify-content: space-between; margin-bottom: var(--space-lg); padding-bottom: var(--space-md); border-bottom: var(--rule-hair) solid var(--color-rule);">
            <h2 class="panel__title" style="font: var(--display-weight) var(--text-xl)/1 var(--font-display); color: var(--color-ink);">Recent Activity</h2>
            <a href="/dashboard/activity" class="panel__link caption" style="color: var(--color-accent); border-bottom: 1px solid var(--color-accent);">View all</a>
          </header>
          <div class="activity-list" style="display: flex; flex-direction: column; gap: var(--space-md);">
            <div v-for="act in recentActivity" :key="act.id" class="activity-item" style="display: flex; gap: var(--space-md); padding: var(--space-md); background: var(--color-paper-2); border-radius: var(--radius-pill); transition: background var(--dur-micro) var(--ease-out);" @mouseenter="hoveredActivity = act.id" @mouseleave="hoveredActivity = null" :style="{ background: hoveredActivity === act.id ? 'var(--color-paper-3)' : 'var(--color-paper-2)' }">
              <div class="activity-item__dot" :style="{ background: act.color }" style="width: 10px; height: 10px; border-radius: 50%; flex-shrink: 0; margin-top: 4px;" />
              <div class="activity-item__content" style="flex: 1; min-width: 0;">
                <p class="activity-item__text" style="color: var(--color-ink); margin-bottom: var(--space-xs);">{{ act.text }}</p>
                <span class="activity-item__time caption">{{ act.time }}</span>
              </div>
            </div>
          </div>
        </article>

        <!-- Clock Events Today -->
        <article class="panel stock crop" style="padding: var(--space-lg); border-radius: var(--radius-card);">
          <header class="panel__header" style="display: flex; align-items: center; justify-content: space-between; margin-bottom: var(--space-lg); padding-bottom: var(--space-md); border-bottom: var(--rule-hair) solid var(--color-rule);">
            <h2 class="panel__title" style="font: var(--display-weight) var(--text-xl)/1 var(--font-display); color: var(--color-ink);">Today's Clock Events</h2>
          </header>
          <div class="timeline" style="display: flex; flex-direction: column; gap: var(--space-lg); position: relative;">
            <div class="timeline__line" style="position: absolute; left: 20px; top: 0; bottom: 0; width: 1px; background: var(--color-rule);" aria-hidden="true" />
            <div v-for="(event, index) in clockEvents" :key="index" class="timeline__item" style="display: flex; gap: var(--space-md); position: relative;">
              <div class="timeline__marker" :class="{ 'timeline__marker--in': event.type === 'in', 'timeline__marker--out': event.type === 'out' }" style="width: 12px; height: 12px; border-radius: 50%; flex-shrink: 0; margin-top: 4px; border: 2px solid var(--color-paper);" :style="{ background: event.type === 'in' ? 'var(--color-accent)' : 'var(--stain-1)' }" aria-hidden="true" />
              <div class="timeline__content" style="flex: 1;">
                <div class="timeline__label" style="font: 500 var(--text-sm)/1 var(--font-body); color: var(--color-ink);">{{ event.label }}</div>
                <div class="timeline__time caption" style="color: var(--color-muted);">{{ event.time }}</div>
              </div>
            </div>
          </div>
        </article>
      </div>

      <!-- Right Column -->
      <div class="dashboard__right" style="display: flex; flex-direction: column; gap: var(--space-xl);">
        <!-- Announcements -->
        <article class="panel stock crop" style="padding: var(--space-lg); border-radius: var(--radius-card);">
          <header class="panel__header" style="display: flex; align-items: center; justify-content: space-between; margin-bottom: var(--space-lg); padding-bottom: var(--space-md); border-bottom: var(--rule-hair) solid var(--color-rule);">
            <h2 class="panel__title" style="font: var(--display-weight) var(--text-xl)/1 var(--font-display); color: var(--color-ink);">Announcements</h2>
            <IconIncidents class="panel__icon" style="width: 24px; height: 24px; color: var(--color-accent);" />
          </header>
          <div class="announcements" style="display: flex; flex-direction: column; gap: var(--space-md);">
            <div v-for="ann in announcements" :key="ann.id" class="announcement" :class="{ 'announcement--unread': !ann.read }" style="padding: var(--space-md); background: var(--color-paper-2); border-radius: var(--radius-pill); border-left: 3px solid; border-left-color: var(--color-accent); transition: background var(--dur-micro) var(--ease-out);">
              <div class="announcement__meta" style="display: flex; align-items: center; justify-content: space-between; margin-bottom: var(--space-xs);">
                <span class="announcement__date caption">{{ ann.date }}</span>
                <span v-if="!ann.read" class="announcement__badge" style="width: 8px; height: 8px; border-radius: 50%; background: var(--color-accent);" aria-label="Unread" />
              </div>
              <h3 class="announcement__title" style="font: var(--serif-small) var(--text-base)/1.3 var(--font-display); color: var(--color-ink); margin-bottom: var(--space-xs);">{{ ann.title }}</h3>
              <p class="announcement__body caption" style="color: var(--color-ink-2);">{{ ann.body }}</p>
            </div>
          </div>
        </article>

        <!-- Quick Actions -->
        <article class="panel stock crop" style="padding: var(--space-lg); border-radius: var(--radius-card);">
          <header class="panel__header" style="display: flex; align-items: center; justify-content: space-between; margin-bottom: var(--space-lg); padding-bottom: var(--space-md); border-bottom: var(--rule-hair) solid var(--color-rule);">
            <h2 class="panel__title" style="font: var(--display-weight) var(--text-xl)/1 var(--font-display); color: var(--color-ink);">Quick Actions</h2>
          </header>
          <div class="quick-actions" style="display: grid; grid-template-columns: repeat(2, 1fr); gap: var(--space-md);">
            <button class="quick-action stock" @click="navigateTo('/dashboard/leave')" style="display: flex; flex-direction: column; align-items: center; gap: var(--space-sm); padding: var(--space-lg); border-radius: var(--radius-pill); border: var(--rule-hair) solid var(--color-rule); background: var(--color-paper); cursor: pointer; transition: all var(--dur-short) var(--ease-out);" @mouseenter="hoveredAction = 'leave'" @mouseleave="hoveredAction = null" :style="{ borderColor: hoveredAction === 'leave' ? 'var(--color-accent)' : 'var(--color-rule)', background: hoveredAction === 'leave' ? 'var(--color-accent-soft)' : 'var(--color-paper)' }">
              <IconLeave style="width: 28px; height: 28px; color: var(--color-accent);" />
              <span class="label">Request Leave</span>
            </button>
            <button class="quick-action stock" @click="navigateTo('/dashboard/documents')" style="display: flex; flex-direction: column; align-items: center; gap: var(--space-sm); padding: var(--space-lg); border-radius: var(--radius-pill); border: var(--rule-hair) solid var(--color-rule); background: var(--color-paper); cursor: pointer; transition: all var(--dur-short) var(--ease-out);" @mouseenter="hoveredAction = 'documents'" @mouseleave="hoveredAction = null" :style="{ borderColor: hoveredAction === 'documents' ? 'var(--color-accent)' : 'var(--color-rule)', background: hoveredAction === 'documents' ? 'var(--color-accent-soft)' : 'var(--color-paper)' }">
              <IconDocuments style="width: 28px; height: 28px; color: var(--color-accent);" />
              <span class="label">Upload Document</span>
            </button>
            <button class="quick-action stock" @click="navigateTo('/dashboard/incidents')" style="display: flex; flex-direction: column; align-items: center; gap: var(--space-sm); padding: var(--space-lg); border-radius: var(--radius-pill); border: var(--rule-hair) solid var(--color-rule); background: var(--color-paper); cursor: pointer; transition: all var(--dur-short) var(--ease-out);" @mouseenter="hoveredAction = 'incidents'" @mouseleave="hoveredAction = null" :style="{ borderColor: hoveredAction === 'incidents' ? 'var(--color-accent)' : 'var(--color-rule)', background: hoveredAction === 'incidents' ? 'var(--color-accent-soft)' : 'var(--color-paper)' }">
              <IconIncidents style="width: 28px; height: 28px; color: var(--stain-1);" />
              <span class="label">Report Incident</span>
            </button>
            <button class="quick-action stock" @click="navigateTo('/dashboard/profile')" style="display: flex; flex-direction: column; align-items: center; gap: var(--space-sm); padding: var(--space-lg); border-radius: var(--radius-pill); border: var(--rule-hair) solid var(--color-rule); background: var(--color-paper); cursor: pointer; transition: all var(--dur-short) var(--ease-out);" @mouseenter="hoveredAction = 'profile'" @mouseleave="hoveredAction = null" :style="{ borderColor: hoveredAction === 'profile' ? 'var(--color-accent)' : 'var(--color-rule)', background: hoveredAction === 'profile' ? 'var(--color-accent-soft)' : 'var(--color-paper)' }">
              <IconProfile style="width: 28px; height: 28px; color: var(--color-accent);" />
              <span class="label">My Profile</span>
            </button>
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
      hoveredActivity: null,
      hoveredAction: null,
    }
  },
  computed: {
    currentDate() {
      return new Intl.DateTimeFormat('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' }).format(new Date())
    }
  }
}
</script>

<style scoped>
@media (max-width: 1024px) {
  .dashboard__main {
    grid-template-columns: 1fr !important;
  }

  .metrics__grid {
    grid-template-columns: repeat(2, 1fr) !important;
  }
}

@media (max-width: 640px) {
  .metrics__grid {
    grid-template-columns: 1fr !important;
  }

  .quick-actions {
    grid-template-columns: 1fr !important;
  }

  .dashboard__header {
    flex-direction: column;
    align-items: flex-start;
    gap: var(--space-md);
  }

  .dashboard__date {
    text-align: left !important;
  }
}
</style>