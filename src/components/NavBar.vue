<script setup lang="ts">
import { bio } from '../data/portfolio'
</script>

<template>
  <nav>
    <div class="nav-inner">
      <a href="#hero" class="nav-name">{{ bio.name }}</a>
      <ul class="nav-links">
        <li><a href="#about">About</a></li>
        <li><a href="#experience">Experience</a></li>
        <li><a href="#projects">Projects</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>
    </div>
  </nav>
</template>

<style scoped>
nav {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  height: var(--nav-height);
  z-index: 100;
  background: rgba(255, 255, 255, 0.92);
  backdrop-filter: blur(8px);
  border-bottom: 1px solid #E5E7EB;
}

.nav-inner {
  max-width: var(--max-width);
  margin: 0 auto;
  padding: 0 var(--space-md);
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.nav-name {
  color: var(--color-text);
  font-weight: 600;
  font-size: var(--text-base);
}

.nav-name:hover {
  text-decoration: none;
}

.nav-links {
  display: flex;
  gap: var(--space-md);
}

.nav-links a {
  color: var(--color-muted);
  font-size: var(--text-sm);
  transition: color 0.15s;
}

.nav-links a:hover {
  color: var(--color-text);
  text-decoration: none;
}

@media (max-width: 599px) {
  .nav-links {
    display: none;
  }
}
</style>
