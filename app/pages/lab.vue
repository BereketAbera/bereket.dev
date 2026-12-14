<script setup lang="ts">
import { lab } from '~/data/lab'

usePageMeta({
  title: 'Lab and earlier work',
  description: 'Experiments and older public code by Bereket Abera, kept apart from the case studies.',
})
</script>

<template>
  <div class="page">
    <header class="on-cobalt band">
      <div class="wrap pt-10 pb-16 lg:pt-14 lg:pb-20">
        <p class="chip">
          Lab
        </p>
        <h1 class="display mt-5 max-w-[44rem] text-[clamp(2.25rem,1.4rem+3vw,3.875rem)] text-cream">
          Lab and earlier work
        </h1>
        <p class="mt-6 max-w-[40rem] text-[1.125rem] leading-[1.6] text-on-cobalt-muted sm:text-[1.25rem]">
          Experiments and older public code, kept apart from the <NuxtLink
            to="/#work"
            class="text-cream"
          >selected work</NuxtLink>.
        </p>
      </div>
      <svg
        class="edge"
        viewBox="0 0 1440 24"
        preserveAspectRatio="xMinYMax slice"
        aria-hidden="true"
        focusable="false"
      >
        <path d="M0 24V13l38-4 41 6 52-7 47 5 61-6 39 7 58-5 44 3 67-7 49 6 36-3 63 5 55-6 42 4 71-5 38 6 57-7 46 5 64-3 41 4 59-6 48 7 53-5 39 3 62-6 44 5 51-4 47 6 39-3 33 2V24Z" />
      </svg>
    </header>

    <div class="wrap pt-12 pb-20 lg:pt-16 lg:pb-24">
      <ul class="entries">
        <li
          v-for="entry in lab"
          :key="entry.title"
          class="entry"
        >
          <p class="year data">
            {{ entry.year }}
          </p>
          <div class="grid gap-x-10 gap-y-3 md:grid-cols-[minmax(0,1fr)_15rem]">
            <div>
              <h2 class="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <span class="font-display text-[1.375rem] leading-tight font-bold tracking-[-0.01em]">{{ entry.title }}</span><span class="visually-hidden">, </span>
                <span class="context">{{ entry.context }}</span>
              </h2>
              <p class="mt-2 max-w-[38rem] text-[1.0625rem] leading-[1.6]">
                {{ entry.note }}
              </p>
            </div>
            <div class="text-[0.9375rem] leading-[1.55] md:pt-1">
              <p class="text-muted">
                {{ entry.stack }}
              </p>
              <ExtLink
                :href="entry.link.href"
                class="mt-1 inline-flex min-h-6 items-center font-semibold"
              >
                {{ entry.link.label }}<span class="visually-hidden">: {{ entry.title }}</span>
              </ExtLink>
            </div>
          </div>
        </li>
      </ul>
    </div>
  </div>
</template>

<style scoped>
.page {
  overflow-x: clip;
}
.band {
  position: relative;
}
.chip {
  display: inline-flex;
  align-items: center;
  min-height: 2.25rem;
  padding: 0.3rem 1rem;
  border-radius: 0.45rem;
  background: var(--sun);
  color: var(--navy);
  font-family: var(--font-display);
  font-size: 0.9375rem;
  font-weight: 700;
  line-height: 1.2;
  box-shadow: 0 6px 14px rgb(8 16 80 / 0.28);
  rotate: -2deg;
}
/* A torn paper edge where the reading area starts. */
.edge {
  position: absolute;
  inset-inline: 0;
  bottom: -1px;
  display: block;
  width: 100%;
  height: 1.5rem;
}
.edge path {
  fill: var(--paper);
}

.entries {
  max-width: 64rem;
  border-top: 2px solid var(--ink);
}
.entry {
  display: grid;
  gap: 0.6rem;
  padding-block: 1.6rem;
  border-bottom: 1px solid var(--hair);
}
@media (width >= 64rem) {
  .entry {
    grid-template-columns: 8.5rem minmax(0, 1fr);
    column-gap: 2.5rem;
  }
}
.year {
  justify-self: start;
  align-self: start;
  padding: 0.15rem 0.6rem;
  border-radius: 999px;
  background: var(--paper-2);
  color: var(--ink);
  white-space: nowrap;
}
@media (width >= 64rem) {
  .year {
    margin-top: 0.2rem;
  }
}
.context {
  font-family: var(--font-display);
  font-size: 0.8125rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--muted);
}
</style>
