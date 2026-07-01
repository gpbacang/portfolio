<script setup lang="ts">
import { bio } from '../data/portfolio'
</script>

<template>
  <section id="hero">
    <div class="inner">
      <img src="/avatar.jpg" :alt="bio.name" class="avatar" />
      <h1>{{ bio.name }}</h1>
      <p class="tagline">{{ bio.tagline }}</p>
      <a href="#experience" class="cta">See my work &rarr;</a>
    </div>
  </section>
</template>

<style scoped>
section {
  scroll-margin-top: var(--nav-height);
  min-height: calc(100vh - var(--nav-height));
  display: flex;
  align-items: center;
}

.inner {
  max-width: var(--max-width);
  margin: 0 auto;
  padding: var(--space-xl) var(--space-md);
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--space-sm);
  width: 100%;
}

.avatar {
  width: 120px;
  height: 120px;
  border-radius: 50%;
  object-fit: cover;
  object-position: center 0%;
  flex-shrink: 0;
  filter: grayscale(100%);
  margin-bottom: var(--space-sm);
}

h1 {
  font-size: var(--text-hero);
  line-height: 1.1;
}

.tagline {
  color: var(--color-muted);
  font-size: var(--text-lg);
  max-width: 480px;
}

.cta {
  font-size: var(--text-sm);
  font-weight: 500;
  letter-spacing: 0.01em;
  margin-top: var(--space-xs);
}
</style>
