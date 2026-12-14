<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'
import Icons from '../components/Icons.vue'

const router = useRouter()
const auth = useAuthStore()

// Mock student data
const studentInfo = ref({
  id: 'CS2024-0452',
  program: 'Bachelor of Computer Science',
  year: 'Year 3',
  gpa: '3.82',
  credits: '96/120',
  advisor: 'Dr. Patricia Williams',
})

const currentClasses = ref([
  { id: 1, code: 'CS301', name: 'Data Structures & Algorithms', instructor: 'Dr. Alan Chen', schedule: 'Mon/Wed 10:00–11:30', room: 'Room 204', attendance: '92%', grade: 'A-' },
  { id: 2, code: 'CS320', name: 'Database Systems', instructor: 'Prof. Maria Santos', schedule: 'Tue/Thu 14:00–15:30', room: 'Lab 101', attendance: '88%', grade: 'B+' },
  { id: 3, code: 'CS350', name: 'Software Engineering', instructor: 'Dr. Robert Kim', schedule: 'Mon 13:00–16:00', room: 'Room 308', attendance: '95%', grade: 'A' },
  { id: 4, code: 'MATH210', name: 'Discrete Mathematics', instructor: 'Dr. Lisa Park', schedule: 'Wed/Fri 09:00–10:30', room: 'Room 112', attendance: '90%', grade: 'A-' },
  { id: 5, code: 'ENG200', name: 'Technical Writing', instructor: 'Prof. James Miller', schedule: 'Tue 16:00–17:30', room: 'Room 150', attendance: '85%', grade: 'B' },
])

const upcomingAssignments = ref([
  { id: 1, class: 'CS301', title: 'Project 3: Graph Algorithms', due: 'Dec 15, 23:59', status: 'in_progress', weight: '25%' },
  { id: 2, class: 'CS320', title: 'SQL Optimization Lab', due: 'Dec 18, 17:00', status: 'not_started', weight: '15%' },
  { id: 3, class: 'CS350', title: 'Sprint 2 Retrospective', due: 'Dec 12, 23:59', status: 'submitted', weight: '10%' },
  { id: 4, class: 'MATH210', title: 'Problem Set 8: Graph Theory', due: 'Dec 20, 23:59', status: 'not_started', weight: '10%' },
  { id: 5, class: 'ENG200', title: 'API Documentation Draft', due: 'Dec 22, 23:59', status: 'in_progress', weight: '20%' },
])

const attendanceSummary = ref([
  { class: 'CS301', attended: 23, total: 25, percentage: 92 },
  { class: 'CS320', attended: 21, total: 24, percentage: 88 },
  { class: 'CS350', attended: 19, total: 20, percentage: 95 },
  { class: 'MATH210', attended: 22, total: 24, percentage: 92 },
  { class: 'ENG200', attended: 17, total: 20, percentage: 85 },
])

const announcements = ref([
  { id: 1, title: 'Final Exam Schedule Published', body: 'Check the portal for your exam dates and rooms. CS301: Dec 18, 9AM, Hall A.', date: 'Dec 10', read: false, priority: 'high' },
  { id: 2, title: 'Career Fair - Jan 15', body: 'Tech companies recruiting for internships and full-time roles. Register by Jan 10.', date: 'Dec 8', read: true, priority: 'medium' },
  { id: 3, title: 'Library Extended Hours', body: 'Open 24/7 during finals week (Dec 16-20). Study rooms bookable online.', date: 'Dec 5', read: true, priority: 'low' },
])

const scheduleToday = ref([
  { time: '09:00–10:30', class: 'MATH210', room: 'Room 112', type: 'lecture' },
  { time: '10:00–11:30', class: 'CS301', room: 'Room 204', type: 'lecture' },
  { time: '13:00–16:00', class: 'CS350', room: 'Room 308', type: 'lab' },
])

function getStatusClass(status) {
  const classes = {
    in_progress: 'status--in-progress',
    not_started: 'status--not-started',
    submitted: 'status--submitted',
    graded: 'status--graded',
  }
  return classes[status] || ''
}

function getPriorityClass(priority) {
  const classes = {
    high: 'priority--high',
    medium: 'priority--medium',
    low: 'priority--low',
  }
  return classes[priority] || ''
}

function formatDate(dateStr) {
  const date = new Date(dateStr)
  return new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric' }).format(date)
}
</script>

<template>
  <div class="student-dashboard">
    <!-- Header -->
    <header class="student-dashboard__header" style="margin-bottom: var(--space-xl); display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: var(--space-md);">
      <div>
        <h1 class="student-dashboard__title">Student Hub</h1>
        <p class="student-dashboard__subtitle caption" style="color: var(--color-muted);">{{ studentInfo.program }} · {{ studentInfo.year }}</p>
      </div>
      <div class="student-dashboard__quick-info" style="display: flex; gap: var(--space-xl); font-size: var(--text-sm);">
        <div style="color: var(--color-muted);">
          <span class="label">Student ID</span>
          <div style="font-family: var(--font-outlier); color: var(--color-ink);">{{ studentInfo.id }}</div>
        </div>
        <div style="color: var(--color-muted);">
          <span class="label">GPA</span>
          <div style="font: var(--display-weight) var(--text-lg)/1 var(--font-display); color: var(--color-accent);">{{ studentInfo.gpa }}</div>
        </div>
        <div style="color: var(--color-muted);">
          <span class="label">Credits</span>
          <div style="font-family: var(--font-outlier); color: var(--color-ink);">{{ studentInfo.credits }}</div>
        </div>
      </div>
    </header>

    <!-- Today's Schedule -->
    <section class="student-dashboard__schedule" aria-label="Today's schedule" style="margin-bottom: var(--space-xl);">
      <div class="panel stock crop" style="padding: var(--space-lg); border-radius: var(--radius-card);">
        <header class="panel__header" style="display: flex; align-items: center; justify-content: space-between; margin-bottom: var(--space-lg); padding-bottom: var(--space-md); border-bottom: var(--rule-hair) solid var(--color-rule);">
          <h2 class="panel__title" style="font: var(--display-weight) var(--text-xl)/1 var(--font-display); color: var(--color-ink);">Today's Schedule</h2>
          <time class="caption" :datetime="new Date().toISOString().split('T')[0]" style="color: var(--color-muted);">{{ currentDate }}</time>
        </header>
        <div class="schedule-list" style="display: flex; flex-direction: column; gap: var(--space-md);" v-if="scheduleToday.length">
          <div v-for="session in scheduleToday" :key="session.time" class="schedule-item" style="display: flex; align-items: center; gap: var(--space-md); padding: var(--space-md); background: var(--color-paper-2); border-radius: var(--radius-pill); border-left: 3px solid var(--color-accent);">
            <div class="schedule-item__time" style="font: var(--text-base)/1 var(--font-outlier); color: var(--color-ink); min-width: 120px; text-align: center; background: var(--color-paper); padding: var(--space-xs) var(--space-sm); border-radius: var(--radius-pill);">{{ session.time }}</div>
            <div class="schedule-item__class" style="flex: 1;">
              <div style="font: 500 var(--text-base)/1.3 var(--font-body); color: var(--color-ink);">{{ session.class }}</div>
              <div class="caption" style="color: var(--color-muted);">{{ session.room }} · {{ session.type }}</div>
            </div>
            <button class="btn" style="min-width: 100px;">Attend</button>
          </div>
        </div>
        <div v-else class="schedule-empty" style="text-align: center; padding: var(--space-2xl); color: var(--color-muted);">No classes scheduled for today</div>
      </div>
    </section>

    <!-- Main Content Grid -->
    <section class="student-dashboard__main" style="display: grid; grid-template-columns: 2fr 1fr; gap: var(--space-xl);">
      <!-- Left Column -->
      <div class="student-dashboard__left" style="display: flex; flex-direction: column; gap: var(--space-xl);">
        <!-- Current Classes -->
        <article class="panel stock crop" style="padding: var(--space-lg); border-radius: var(--radius-card);">
          <header class="panel__header" style="display: flex; align-items: center; justify-content: space-between; margin-bottom: var(--space-lg); padding-bottom: var(--space-md); border-bottom: var(--rule-hair) solid var(--color-rule);">
            <h2 class="panel__title" style="font: var(--display-weight) var(--text-xl)/1 var(--font-display); color: var(--color-ink);">Current Classes</h2>
            <router-link to="/student/classes" class="panel__link caption" style="color: var(--color-accent); border-bottom: 1px solid var(--color-accent);">View all</router-link>
          </header>
          <div class="table-container" style="overflow-x: auto;">
            <table class="data-table" style="width: 100%; border-collapse: collapse; font-size: var(--text-sm);">
              <thead>
                <tr style="border-bottom: var(--rule-head) solid var(--color-ink);">
                  <th style="text-align: left; padding: var(--space-md); font: var(--serif-small) var(--text-sm)/1 var(--font-display); color: var(--color-ink);">Course</th>
                  <th style="text-align: left; padding: var(--space-md); font: var(--serif-small) var(--text-sm)/1 var(--font-display); color: var(--color-ink);">Instructor</th>
                  <th style="text-align: left; padding: var(--space-md); font: var(--serif-small) var(--text-sm)/1 var(--font-display); color: var(--color-ink);">Schedule</th>
                  <th style="text-align: center; padding: var(--space-md); font: var(--serif-small) var(--text-sm)/1 var(--font-display); color: var(--color-ink);">Attendance</th>
                  <th style="text-align: center; padding: var(--space-md); font: var(--serif-small) var(--text-sm)/1 var(--font-display); color: var(--color-ink);">Grade</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="cls in currentClasses" :key="cls.id" style="border-bottom: var(--rule-hair) solid var(--color-rule);" @mouseenter="hoveredClass = cls.id" @mouseleave="hoveredClass = null" :style="{ background: hoveredClass === cls.id ? 'var(--color-paper-2)' : 'transparent' }">
                  <td style="padding: var(--space-md);">
                    <div>
                      <div style="font: 500 var(--text-sm)/1.3 var(--font-body); color: var(--color-ink);">{{ cls.code }} · {{ cls.name }}</div>
                    </div>
                  </td>
                  <td style="padding: var(--space-md); color: var(--color-ink-2);">{{ cls.instructor }}</td>
                  <td style="padding: var(--space-md); color: var(--color-muted);">{{ cls.schedule }} · {{ cls.room }}</td>
                  <td style="padding: var(--space-md); text-align: center;">
                    <div class="attendance-badge" :style="{ color: cls.percentage >= 90 ? 'oklch(41% 0.075 248)' : cls.percentage >= 80 ? 'var(--stain-3)' : 'var(--stain-1)' }" style="font: var(--text-sm)/1 var(--font-outlier); font-weight: 500;">{{ cls.attendance }}</div>
                  </td>
                  <td style="padding: var(--space-md); text-align: center; font: var(--display-weight) var(--text-base)/1 var(--font-display); color: var(--color-ink);">{{ cls.grade }}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </article>

        <!-- Upcoming Assignments -->
        <article class="panel stock crop" style="padding: var(--space-lg); border-radius: var(--radius-card);">
          <header class="panel__header" style="display: flex; align-items: center; justify-content: space-between; margin-bottom: var(--space-lg); padding-bottom: var(--space-md); border-bottom: var(--rule-hair) solid var(--color-rule);">
            <h2 class="panel__title" style="font: var(--display-weight) var(--text-xl)/1 var(--font-display); color: var(--color-ink);">Upcoming Assignments</h2>
            <router-link to="/student/assignments" class="panel__link caption" style="color: var(--color-accent); border-bottom: 1px solid var(--color-accent);">View all</router-link>
          </header>
          <div class="assignments-list" style="display: flex; flex-direction: column; gap: var(--space-md);">
            <div v-for="assign in upcomingAssignments" :key="assign.id" class="assignment-item" @mouseenter="hoveredAssignment = assign.id" @mouseleave="hoveredAssignment = null" :style="{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: 'var(--space-md)',
              background: hoveredAssignment === assign.id ? 'var(--color-paper-3)' : 'var(--color-paper-2)',
              borderRadius: 'var(--radius-pill)',
              borderLeft: '3px solid',
              borderLeftColor: assign.status === 'submitted' ? 'oklch(41% 0.075 248)' : assign.status === 'in_progress' ? 'var(--stain-3)' : 'var(--color-muted)'
            }">
              <div class="assignment-item__info" style="flex: 1; min-width: 0;">
                <div class="assignment-item__class caption" style="color: var(--color-accent); font-weight: 500; margin-bottom: var(--space-xs);">{{ assign.class }}</div>
                <div class="assignment-item__title" style="font: var(--serif-small) var(--text-base)/1.3 var(--font-display); color: var(--color-ink); margin-bottom: var(--space-xs);">{{ assign.title }}</div>
                <div class="assignment-item__meta" style="display: flex; gap: var(--space-md); font-size: var(--text-xs); color: var(--color-muted);">
                  <span>Due {{ formatDate(assign.due) }}</span>
                  <span>Weight: {{ assign.weight }}</span>
                </div>
              </div>
              <span class="status-badge" :class="getStatusClass(assign.status)" style="display: inline-flex; align-items: center; padding: var(--space-xs) var(--space-sm); border-radius: var(--radius-pill); font: 500 var(--text-xs)/1 var(--font-body); text-transform: capitalize; white-space: nowrap;">
                {{ assign.status.replace('_', ' ') }}
              </span>
            </div>
          </div>
        </article>
      </div>

      <!-- Right Column -->
      <div class="student-dashboard__right" style="display: flex; flex-direction: column; gap: var(--space-xl);">
        <!-- Attendance Summary -->
        <article class="panel stock crop" style="padding: var(--space-lg); border-radius: var(--radius-card);">
          <header class="panel__header" style="display: flex; align-items: center; justify-content: space-between; margin-bottom: var(--space-lg); padding-bottom: var(--space-md); border-bottom: var(--rule-hair) solid var(--color-rule);">
            <h2 class="panel__title" style="font: var(--display-weight) var(--text-xl)/1 var(--font-display); color: var(--color-ink);">Attendance Overview</h2>
            <router-link to="/student/attendance" class="panel__link caption" style="color: var(--color-accent); border-bottom: 1px solid var(--color-accent);">Details</router-link>
          </header>
          <div class="attendance-summary" style="display: flex; flex-direction: column; gap: var(--space-md);">
            <div v-for="att in attendanceSummary" :key="att.class" class="attendance-summary-item" @mouseenter="hoveredAttendance = att.class" @mouseleave="hoveredAttendance = null" :style="{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: 'var(--space-md)',
              background: hoveredAttendance === att.class ? 'var(--color-paper-3)' : 'var(--color-paper-2)',
              borderRadius: 'var(--radius-pill)'
            }">
              <div class="attendance-summary__class" style="font: 500 var(--text-sm)/1 var(--font-body); color: var(--color-ink);">{{ att.class }}</div>
              <div class="attendance-summary__progress" style="display: flex; align-items: center; gap: var(--space-md); min-width: 150px;">
                <div style="flex: 1; height: 6px; background: var(--color-paper-3); border-radius: 3px; overflow: hidden;">
                  <div class="attendance-summary__bar" :style="{ width: att.percentage + '%', background: att.percentage >= 90 ? 'oklch(41% 0.075 248)' : att.percentage >= 80 ? 'var(--stain-3)' : 'var(--stain-1)', transition: 'width var(--dur-long) var(--ease-out)', height: '100%', borderRadius: '3px' }" />
                </div>
                <span class="attendance-summary__pct" style="font: var(--text-sm)/1 var(--font-outlier); color: var(--color-ink); min-width: 40px; text-align: right;">{{ att.percentage }}%</span>
              </div>
            </div>
          </div>
        </article>

        <!-- Announcements -->
        <article class="panel stock crop" style="padding: var(--space-lg); border-radius: var(--radius-card);">
          <header class="panel__header" style="display: flex; align-items: center; justify-content: space-between; margin-bottom: var(--space-lg); padding-bottom: var(--space-md); border-bottom: var(--rule-hair) solid var(--color-rule);">
            <h2 class="panel__title" style="font: var(--display-weight) var(--text-xl)/1 var(--font-display); color: var(--color-ink);">Announcements</h2>
          </header>
          <div class="announcements" style="display: flex; flex-direction: column; gap: var(--space-md);">
            <div v-for="ann in announcements" :key="ann.id" class="announcement" :class="{ 'announcement--unread': !ann.read }" @mouseenter="hoveredAnnouncement = ann.id" @mouseleave="hoveredAnnouncement = null" :style="{
              padding: 'var(--space-md)',
              background: hoveredAnnouncement === ann.id ? 'var(--color-paper-3)' : 'var(--color-paper-2)',
              borderRadius: 'var(--radius-pill)',
              borderLeft: '3px solid',
              borderLeftColor: ann.priority === 'high' ? 'var(--stain-1)' : ann.priority === 'medium' ? 'var(--stain-3)' : 'var(--color-muted)'
            }">
              <div class="announcement__meta" style="display: flex; align-items: center; justify-content: space-between; margin-bottom: var(--space-xs);">
                <span class="announcement__date caption">{{ ann.date }}</span>
                <span v-if="!ann.read" class="announcement__badge" style="width: 8px; height: 8px; border-radius: 50%; background: var(--color-accent);" aria-label="Unread" />
              </div>
              <div class="announcement__header" style="display: flex; align-items: center; justify-content: space-between; margin-bottom: var(--space-xs);">
                <h3 class="announcement__title" style="font: var(--serif-small) var(--text-base)/1.3 var(--font-display); color: var(--color-ink);">{{ ann.title }}</h3>
                <span class="priority-badge" :class="getPriorityClass(ann.priority)" style="display: inline-flex; align-items: center; padding: var(--space-xs) var(--space-sm); border-radius: var(--radius-pill); font: 500 var(--text-xs)/1 var(--font-body); text-transform: capitalize;">
                  {{ ann.priority }}
                </span>
              </div>
              <p class="announcement__body caption" style="color: var(--color-ink-2);">{{ ann.body }}</p>
            </div>
          </div>
        </article>

        <!-- Academic Advisor -->
        <article class="panel stock crop" style="padding: var(--space-lg); border-radius: var(--radius-card);">
          <header class="panel__header" style="display: flex; align-items: center; justify-content: space-between; margin-bottom: var(--space-lg); padding-bottom: var(--space-md); border-bottom: var(--rule-hair) solid var(--color-rule);">
            <h2 class="panel__title" style="font: var(--display-weight) var(--text-xl)/1 var(--font-display); color: var(--color-ink);">Academic Advisor</h2>
          </header>
          <div class="advisor-card" style="display: flex; align-items: center; gap: var(--space-md); padding: var(--space-md); background: var(--color-paper-2); border-radius: var(--radius-pill);">
            <div class="advisor-card__avatar" style="width: 56px; height: 56px; border-radius: 50%; background: var(--color-accent); color: var(--color-accent-ink); display: flex; align-items: center; justify-content: center; font: var(--display-weight) var(--text-2xl)/1 var(--font-display);">{{ studentInfo.advisor.split(' ').map(n => n[0]).join('') }}</div>
            <div class="advisor-card__info" style="flex: 1;">
              <div style="font: var(--serif-small) var(--text-base)/1.3 var(--font-display); color: var(--color-ink);">{{ studentInfo.advisor }}</div>
              <div class="caption" style="color: var(--color-muted);">Academic Advisor · CS Department</div>
            </div>
            <button class="btn" style="min-width: 100px;">Message</button>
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
      hoveredClass: null,
      hoveredAssignment: null,
      hoveredAttendance: null,
      hoveredAnnouncement: null,
    }
  },
  computed: {
    currentDate() {
      return new Intl.DateTimeFormat('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' }).format(new Date())
    }
  },
  methods: {
    getStatusClass,
    getPriorityClass,
    formatDate,
  }
}
</script>

<style scoped>
@media (max-width: 1024px) {
  .student-dashboard__main {
    grid-template-columns: 1fr !important;
  }

  .student-dashboard__quick-info {
    flex-wrap: wrap !important;
  }
}

@media (max-width: 768px) {
  .data-table th,
  .data-table td {
    padding: var(--space-sm) !important;
    font-size: var(--text-xs) !important;
  }
}

@media (max-width: 480px) {
  .schedule-item {
    flex-direction: column !important;
    align-items: flex-start !important;
    gap: var(--space-sm) !important;
  }

  .schedule-item__time {
    min-width: auto !important;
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

.status--in-progress {
  background: oklch(89% 0.035 58);
  color: oklch(55% 0.15 58);
}

.status--not-started {
  background: var(--color-paper-3);
  color: var(--color-muted);
}

.status--submitted {
  background: var(--color-accent-soft);
  color: var(--color-accent);
}

.status--graded {
  background: oklch(89% 0.035 130);
  color: oklch(35% 0.15 130);
}

.priority-badge {
  background: var(--color-paper-2);
  color: var(--color-ink);
}

.priority--high {
  background: oklch(89% 0.035 15);
  color: oklch(55% 0.15 15);
}

.priority--medium {
  background: var(--color-accent-soft);
  color: var(--color-accent);
}

.priority--low {
  background: var(--color-paper-3);
  color: var(--color-muted);
}
</style>