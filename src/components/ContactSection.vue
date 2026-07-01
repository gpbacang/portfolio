<script setup lang="ts">
import { bio } from '../data/portfolio'
</script>

<template>
  <section id="contact">
    <div class="inner">
      <h2>Contact</h2>
      <p>Have a project in mind or just want to say hello?</p>
      <a :href="`mailto:${bio.email}`" class="email-link">{{ bio.email }}</a>
      <div class="social-links">
        <a :href="bio.github" target="_blank" rel="noopener noreferrer">GitHub</a>
        <a :href="bio.linkedin" target="_blank" rel="noopener noreferrer">LinkedIn</a>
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
  padding-bottom: calc(var(--space-xl) * 1.5);
}

h2 {
  font-size: var(--text-xl);
  margin-bottom: var(--space-md);
}

p {
  color: var(--color-muted);
  margin-bottom: var(--space-md);
}

.email-link {
  display: inline-block;
  font-size: var(--text-lg);
  font-weight: 500;
  margin-bottom: var(--space-md);
}

.social-links {
  display: flex;
  gap: var(--space-md);
}

.social-links a {
  color: var(--color-muted);
  font-size: var(--text-sm);
}

.social-links a:hover {
  color: var(--color-text);
}
</style>
