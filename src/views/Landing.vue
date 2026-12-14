<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'
import Icon from '../components/Icons.vue'

const router = useRouter()
const auth = useAuthStore()

const stats = [
  { value: '50K+', label: 'Active Teams' },
  { value: '2M+', label: 'Employees Served' },
  { value: '99.9%', label: 'Uptime Guarantee' },
  { value: '24/7', label: 'Global Support' },
]

const features = [
  {
    icon: 'leave',
    title: 'Leave Management',
    description: 'Streamlined request, approval, and tracking workflows with customizable policies per department.',
  },
  {
    icon: 'attendance',
    title: 'Time Clock & Attendance',
    description: 'Biometric, mobile, and web clock-in with geofencing, schedules, and overtime rules.',
  },
  {
    icon: 'documents',
    title: 'Document Workflow',
    description: 'Secure document storage, e-signatures, version control, and compliance-ready audit trails.',
  },
  {
    icon: 'incidents',
    title: 'Incident Management',
    description: 'Report, track, and resolve workplace incidents with automated escalation and analytics.',
  },
  {
    icon: 'team',
    title: 'Team Directory',
    description: 'Rich profiles, org charts, skills matrix, and seamless onboarding/offboarding flows.',
  },
  {
    icon: 'payroll',
    title: 'Payroll Integration',
    description: 'Automated calculations, tax compliance, multi-currency, and direct deposit scheduling.',
  },
]

const testimonials = [
  {
    quote: "HR Platform transformed how we manage our distributed team. The leave workflow alone saved us 20 hours a week.",
    author: 'Priya Sharma',
    role: 'VP Operations, Meridian Labs',
  },
  {
    quote: "Finally, an HR system that doesn't feel like enterprise software. Beautiful, fast, and actually used by our people.",
    author: 'James Ochieng',
    role: 'Founder, Kijani Technologies',
  },
  {
    quote: "The attendance module with geofencing was exactly what our manufacturing sites needed. Implementation took days, not months.",
    author: 'Carmen Ruiz',
    role: 'HR Director, Apex Manufacturing',
  },
]

function scrollToLogin(role = 'staff') {
  router.push({ path: '/login', query: { role } })
}

function formatDate(date) {
  return new Intl.DateTimeFormat('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' }).format(date)
}
</script>

<template>
  <div class="landing">
    <!-- Hero Section -->
    <section class="hero" aria-labelledby="hero-heading">
      <div class="container hero__grid">
        <div class="hero__content">
          <span class="hero__badge stock" style="display: inline-flex; padding: var(--space-xs) var(--space-md); margin-bottom: var(--space-lg);">
            <span class="label" style="text-transform: lowercase; letter-spacing: 0.05em;">New — Team Intelligence v2.0</span>
          </span>

          <h1 id="hero-heading" class="hero__headline">
            HR that works
            <br />
            <span class="hero__accent">like your best hire</span>
          </h1>

          <p class="hero__statement statement">
            Leave, attendance, documents, incidents, and payroll — unified in one platform your team will actually use.
          </p>

          <div class="hero__actions" style="display: flex; gap: var(--space-md); margin-top: var(--space-xl); flex-wrap: wrap;">
            <button class="btn btn--primary" @click="scrollToLogin('staff')" style="min-width: 200px;">
              Start Free Trial
            </button>
            <button class="btn" @click="scrollToLogin('admin')" style="min-width: 200px;">
              Admin Demo
            </button>
          </div>

          <p class="hero__trust" style="margin-top: var(--space-lg); color: var(--color-muted); font-size: var(--text-sm);">
            No credit card · 14-day trial · Cancel anytime · SOC 2 Type II certified
          </p>
        </div>

        <div class="hero__visual stock crop" aria-hidden="true" style="aspect-ratio: 4/3; border-radius: var(--radius-card); overflow: hidden; position: relative;">
          <div class="hero__dashboard-preview" style="width: 100%; height: 100%; background: linear-gradient(135deg, var(--color-paper-2), var(--color-paper-3)); padding: var(--space-lg); display: flex; flex-direction: column; gap: var(--space-md);">
            <div class="preview__header" style="display: flex; align-items: center; justify-content: space-between; border-bottom: var(--rule-hair) solid var(--color-rule); padding-bottom: var(--space-md);">
              <span class="label">Dashboard</span>
              <span class="caption" style="color: var(--color-muted);">{{ formatDate(new Date()) }}</span>
            </div>

            <div class="preview__cards" style="display: grid; grid-template-columns: repeat(2, 1fr); gap: var(--space-md);">
              <div class="preview__card stock" style="padding: var(--space-md); border-radius: var(--radius-card);">
                <div class="preview__card-label label">Leave Balance</div>
                <div class="preview__card-value" style="font: var(--display-weight) var(--text-3xl)/1 var(--font-display); color: var(--color-ink);">24 days</div>
                <div class="preview__card-detail caption">12 used · 2 pending</div>
              </div>

              <div class="preview__card stock" style="padding: var(--space-md); border-radius: var(--radius-card);">
                <div class="preview__card-label label">Clock Status</div>
                <div class="preview__card-value" style="font: var(--display-weight) var(--text-3xl)/1 var(--font-display); color: var(--color-accent);">Clocked In</div>
                <div class="preview__card-detail caption">Since 08:42 AM · 6h 18m</div>
              </div>

              <div class="preview__card stock" style="padding: var(--space-md); border-radius: var(--radius-card);">
                <div class="preview__card-label label">Pending Approvals</div>
                <div class="preview__card-value" style="font: var(--display-weight) var(--text-3xl)/1 var(--font-display); color: var(--color-ink);">3</div>
                <div class="preview__card-detail caption">2 leave · 1 expense</div>
              </div>

              <div class="preview__card stock" style="padding: var(--space-md); border-radius: var(--radius-card);">
                <div class="preview__card-label label">Team Online</div>
                <div class="preview__card-value" style="font: var(--display-weight) var(--text-3xl)/1 var(--font-display); color: var(--color-ink);">18/24</div>
                <div class="preview__card-detail caption">4 on leave · 2 remote</div>
              </div>
            </div>

            <div class="preview__activity" style="border-top: var(--rule-hair) solid var(--color-rule); padding-top: var(--space-md);">
              <div class="label" style="margin-bottom: var(--space-sm);">Recent Activity</div>
              <div class="preview__activity-list" style="display: flex; flex-direction: column; gap: var(--space-sm);">
                <div v-for="act in activities" :key="act.id" class="preview__activity-item" style="display: flex; align-items: center; gap: var(--space-md); padding: var(--space-sm); background: var(--color-paper-2); border-radius: var(--radius-pill);">
                  <div class="preview__activity-dot" :style="{ background: act.color }" style="width: 8px; height: 8px; border-radius: 50%; flex-shrink: 0;" />
                  <div class="preview__activity-text" style="flex: 1; min-width: 0;">
                    <span class="caption" style="color: var(--color-ink);">{{ act.text }}</span>
                    <span class="caption" style="color: var(--color-muted);">{{ act.time }}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Stats Bar -->
    <section class="stats" aria-label="Platform statistics">
      <div class="container">
        <div class="stats__grid" style="display: grid; grid-template-columns: repeat(4, 1fr); gap: var(--space-xl); padding: var(--space-3xl) 0; border-top: var(--rule-head) solid var(--color-ink); border-bottom: var(--rule-hair) solid var(--color-rule);">
          <div v-for="stat in stats" :key="stat.label" class="stats__item" style="text-align: center;">
            <div class="stats__value" style="font: var(--display-weight) var(--text-5xl)/1 var(--font-display); color: var(--color-ink); letter-spacing: var(--tracking-display);">{{ stat.value }}</div>
            <div class="stats__label label">{{ stat.label }}</div>
          </div>
        </div>
      </div>
    </section>

    <!-- Features -->
    <section class="features" aria-labelledby="features-heading">
      <div class="container">
        <header class="features__header" style="text-align: center; margin-bottom: var(--space-3xl);">
          <h2 id="features-heading" class="features__title">Built for how teams actually work</h2>
          <p class="statement" style="max-width: 600px; margin: var(--space-lg) auto 0;">Six modules, one platform. Each designed to replace a standalone tool you're paying for today.</p>
        </header>

        <div class="features__grid" style="display: grid; grid-template-columns: repeat(3, 1fr); gap: var(--space-xl);">
          <article v-for="feature in features" :key="feature.title" class="feature-card stock crop" style="padding: var(--space-xl); border-radius: var(--radius-card); transition: transform var(--dur-short) var(--ease-out), box-shadow var(--dur-short) var(--ease-out);" @mouseenter="hoveredFeature = feature.title" @mouseleave="hoveredFeature = null" :style="{ transform: hoveredFeature === feature.title ? 'translateY(-4px)' : 'none', boxShadow: hoveredFeature === feature.title ? 'var(--shadow-card)' : 'none' }">
            <div class="feature-card__icon" style="width: 48px; height: 48px; display: flex; align-items: center; justify-content: center; background: var(--color-paper-2); border-radius: var(--radius-pill); margin-bottom: var(--space-lg); color: var(--color-accent);">
              <Icon :name="feature.icon" />
            </div>
            <h3 class="feature-card__title" style="font: var(--display-weight) var(--text-xl)/1.2 var(--font-display); color: var(--color-ink); margin-bottom: var(--space-md);">{{ feature.title }}</h3>
            <p class="feature-card__desc" style="color: var(--color-ink-2);">{{ feature.description }}</p>
          </article>
        </div>
      </div>
    </section>

    <!-- Testimonials -->
    <section class="testimonials" aria-labelledby="testimonials-heading">
      <div class="container">
        <header class="testimonials__header" style="text-align: center; margin-bottom: var(--space-3xl);">
          <h2 id="testimonials-heading" class="testimonials__title">Trusted by teams worldwide</h2>
        </header>

        <div class="testimonials__grid" style="display: grid; grid-template-columns: repeat(3, 1fr); gap: var(--space-xl);">
          <blockquote v-for="t in testimonials" :key="t.author" class="testimonial stock crop" style="padding: var(--space-xl); border-radius: var(--radius-card);">
            <p class="testimonial__quote" style="font: var(--statement-weight) var(--text-lg)/1.5 var(--font-display); color: var(--color-ink); margin-bottom: var(--space-xl); letter-spacing: var(--tracking-statement);">{{ t.quote }}</p>
            <footer class="testimonial__author">
              <div class="testimonial__name" style="font: 500 var(--text-base)/1.3 var(--font-body); color: var(--color-ink);">{{ t.author }}</div>
              <div class="testimonial__role caption">{{ t.role }}</div>
            </footer>
          </blockquote>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <section class="cta" aria-labelledby="cta-heading">
      <div class="container">
        <div class="cta__card stock crop" style="padding: var(--space-4xl); text-align: center; border-radius: var(--radius-card);">
          <h2 id="cta-heading" class="cta__title" style="font: var(--display-weight) var(--text-4xl)/1.1 var(--font-display); color: var(--color-ink); margin-bottom: var(--space-md); letter-spacing: var(--tracking-display);">Ready to simplify HR?</h2>
          <p class="cta__desc statement" style="max-width: 600px; margin: 0 auto var(--space-xl);">Join 50,000+ teams who've replaced their HR stack with one platform.</p>
          <div class="cta__actions" style="display: flex; gap: var(--space-md); justify-content: center; flex-wrap: wrap;">
            <button class="btn btn--primary" @click="scrollToLogin('staff')" style="min-width: 200px;">Start Free Trial</button>
            <button class="btn" @click="scrollToLogin('admin')" style="min-width: 200px;">Watch Demo</button>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script>
export default {
  data() {
    return {
      hoveredFeature: null,
      activities: [
        { id: 1, text: 'Sarah approved Marcus\'s leave request', time: '2 min ago', color: 'oklch(41% 0.075 248)' },
        { id: 2, text: 'New document: Q4 Performance Review', time: '15 min ago', color: 'oklch(66% 0.055 132)' },
        { id: 3, text: 'Incident #INC-2024-0892 resolved', time: '1 hour ago', color: 'oklch(70% 0.075 14)' },
        { id: 4, text: 'Payroll run scheduled for Friday', time: '3 hours ago', color: 'oklch(60% 0.080 58)' },
      ],
    }
  },
}
</script>

<style scoped>
.landing {
  overflow-x: clip;
}

.hero {
  padding: var(--space-4xl) var(--container-padding);
  min-height: 80vh;
  display: flex;
  align-items: center;
}

.hero__grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--space-3xl);
  align-items: start;
  max-width: var(--container-max);
  margin: 0 auto;
  width: 100%;
}

.hero__headline {
  font-size: var(--text-5xl);
  line-height: 1.02;
  letter-spacing: var(--tracking-display);
  margin-bottom: var(--space-lg);
}

.hero__accent {
  color: var(--color-accent);
}

.hero__statement {
  font-size: var(--text-xl);
  max-width: 50ch;
}

@media (max-width: 1024px) {
  .hero__grid {
    grid-template-columns: 1fr;
  }

  .hero__visual {
    order: -1;
    max-width: 500px;
    margin: 0 auto;
  }

  .hero__headline {
    font-size: var(--text-4xl);
  }
}

@media (max-width: 640px) {
  .hero {
    padding: var(--space-2xl) var(--container-padding);
    min-height: auto;
  }

  .hero__headline {
    font-size: var(--text-3xl);
  }

  .hero__statement {
    font-size: var(--text-lg);
  }

  .stats__grid {
    grid-template-columns: repeat(2, 1fr) !important;
    gap: var(--space-lg) !important;
  }

  .stats__value {
    font-size: var(--text-3xl) !important;
  }

  .features__grid,
  .testimonials__grid {
    grid-template-columns: 1fr !important;
  }
}

.stats__grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: var(--space-xl);
}

.features__grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: var(--space-xl);
}

.testimonials__grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: var(--space-xl);
}

.cta__card {
  max-width: 800px;
  margin: 0 auto;
}
</style>
