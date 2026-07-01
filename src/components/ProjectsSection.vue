<script setup lang="ts">
import { projects } from '../data/portfolio'
</script>

<template>
  <section id="projects">
    <div class="inner">
      <h2>Projects</h2>
      <div class="project-list">
        <article v-for="project in projects" :key="project.name">
          <div class="project-header">
            <h3>
              <a :href="project.url" target="_blank" rel="noopener noreferrer">{{ project.name }}</a>
            </h3>
            <span class="status muted">{{ project.status }}</span>
          </div>
          <p class="description">{{ project.description }}</p>
          <ul class="tech">
            <li v-for="t in project.tech" :key="t">{{ t }}</li>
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

.project-list {
  display: flex;
  flex-direction: column;
  gap: var(--space-lg);
}

.project-header {
  display: flex;
  align-items: baseline;
  gap: var(--space-sm);
  margin-bottom: var(--space-xs);
}

h3 {
  font-size: var(--text-lg);
  font-weight: 600;
}

h3 a {
  color: var(--color-text);
}

h3 a:hover {
  color: var(--color-accent);
  text-decoration: none;
}

.status {
  font-size: var(--text-sm);
  color: var(--color-muted);
}

.description {
  color: var(--color-muted);
  margin-bottom: var(--space-sm);
  max-width: 560px;
}

.tech {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-xs);
}

.tech li {
  font-size: var(--text-sm);
  color: var(--color-muted);
  border: 1px solid #E5E7EB;
  padding: 2px 10px;
  border-radius: 999px;
}
</style>
