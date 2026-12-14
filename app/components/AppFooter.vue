<script setup lang="ts">
import { mailto, profile } from '~/data/profile'
</script>

<template>
  <footer class="no-print on-cobalt">
    <div class="wrap grid gap-8 border-t border-white/20 py-10 text-[0.95rem] md:grid-cols-[1fr_auto] md:items-end">
      <div>
        <p class="font-display text-[1.15rem] font-bold">
          {{ profile.name }}
          <span
            lang="am"
            aria-hidden="true"
            class="ml-2 font-ethiopic text-[1rem] font-normal text-on-cobalt-muted"
          >{{ profile.nameGeez }}</span>
        </p>
        <p class="mt-1 text-on-cobalt-muted">
          {{ profile.title }} · Remote from Addis Ababa&nbsp;·&nbsp;{{ profile.utcOffset }}
        </p>
        <ul class="mt-4 flex flex-wrap gap-x-6 gap-y-2">
          <li><a :href="mailto">{{ profile.email }}</a></li>
          <li>
            <ExtLink :href="profile.links.github">GitHub</ExtLink>
          </li>
          <li v-if="profile.links.linkedin">
            <ExtLink :href="profile.links.linkedin">LinkedIn</ExtLink>
          </li>
          <li>
            <NuxtLink to="/resume">Résumé</NuxtLink>
          </li>
        </ul>
      </div>
      <p class="text-[0.85rem] leading-relaxed text-on-cobalt-muted md:text-right">
        © 2026 {{ profile.name }} · Nuxt 4, Vue 3, Tailwind 4, Motion<br>
        <ExtLink :href="profile.links.source">Source on GitHub</ExtLink>
        <span
          class="ml-3 font-ethiopic text-[1rem] text-cream"
          aria-hidden="true"
        >፨</span>
      </p>
    </div>
  </footer>
</template>
