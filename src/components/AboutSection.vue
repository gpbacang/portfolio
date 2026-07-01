<script setup lang="ts">
import { bio } from '../data/portfolio'
</script>

<template>
  <section id="about">
    <div class="inner">
      <h2>About</h2>
      <p>{{ bio.about }}</p>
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
  margin-bottom: var(--space-md);
}

p {
  color: var(--color-muted);
  max-width: 560px;
}
</style>
