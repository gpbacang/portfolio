<script setup lang="ts">
import { jobs } from '../data/portfolio'
</script>

<template>
  <section id="experience">
    <div class="inner">
      <h2>Experience</h2>
      <div class="jobs">
        <article v-for="job in jobs" :key="`${job.company}-${job.role}`">
          <div class="job-header">
            <h3>{{ job.role }}</h3>
            <span class="muted">{{ job.company }} &middot; {{ job.period }}</span>
          </div>
          <ul class="highlights">
            <li v-for="(point, i) in job.highlights" :key="i">{{ point }}</li>
          </ul>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
section {
  scroll-margin-top: var(--nav-height);
  border-top: 1px solid #E5E7EB;
}

.inner {
  max-width: var(--max-width);
  margin: 0 auto;
  padding: var(--space-xl) var(--space-md);
}

h2 {
  font-size: var(--text-xl);
  margin-bottom: var(--space-lg);
}

.jobs {
  display: flex;
  flex-direction: column;
  gap: var(--space-lg);
}

.job-header {
  margin-bottom: var(--space-sm);
}

h3 {
  font-size: var(--text-lg);
  font-weight: 600;
  margin-bottom: var(--space-xs);
}

.highlights {
  display: flex;
  flex-direction: column;
  gap: var(--space-xs);
}

.highlights li {
  color: var(--color-muted);
  padding-left: var(--space-sm);
  position: relative;
}

.highlights li::before {
  content: '—';
  position: absolute;
  left: 0;
  color: #D1D5DB;
}
</style>
