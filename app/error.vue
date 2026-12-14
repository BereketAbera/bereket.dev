<script setup lang="ts">
import type { NuxtError } from '#app'
import { profile } from '~/data/profile'

const props = defineProps<{ error: NuxtError }>()
const notFound = computed(() => props.error.statusCode === 404)

// error.vue renders without app.vue, so its titleTemplate doesn't apply here.
useHead({ title: `${notFound.value ? 'Page not found' : 'Something went wrong'} · ${profile.name}` })
useSeoMeta({ robots: 'noindex' })

const ways = [
  { label: 'Home', note: 'Start from the top', to: '/' },
  { label: 'Selected work', note: 'Products I built and run', to: '/#work' },
  { label: 'Résumé', note: 'Experience and skills', to: '/resume' },
]
</script>

<template>
  <NuxtLayout>
    <div class="page">
      <section
        class="on-cobalt band"
        aria-labelledby="error-title"
      >
        <div class="wrap relative pt-14 pb-20 lg:pt-20 lg:pb-28">
          <p
            class="sticker code"
            aria-hidden="true"
          >
            {{ error.statusCode }}
          </p>
          <p class="visually-hidden">
            Error {{ error.statusCode }}
          </p>
          <h1
            id="error-title"
            class="display max-w-[40rem] text-[clamp(2.25rem,1.4rem+3vw,3.875rem)] text-cream"
          >
            {{ notFound ? 'Nothing is at this address.' : 'Something went wrong.' }}
          </h1>
          <p class="mt-6 max-w-[34rem] text-[1.125rem] leading-[1.6] text-on-cobalt-muted sm:text-[1.25rem]">
            {{ notFound ? 'The link may be old, or the page may have moved.' : 'Please try again in a moment.' }}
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
      </section>

      <nav
        aria-label="Ways back"
        class="wrap pt-12 pb-20 lg:pt-16 lg:pb-24"
      >
        <ul class="grid max-w-[56rem] gap-4 sm:grid-cols-3">
          <li
            v-for="way in ways"
            :key="way.to"
          >
            <NuxtLink
              :to="way.to"
              class="way"
            >
              <span class="way-title">{{ way.label }}<span aria-hidden="true"> →</span></span>
              <span class="way-note">{{ way.note }}</span>
            </NuxtLink>
          </li>
        </ul>
      </nav>
    </div>
  </NuxtLayout>
</template>

<style scoped>
.page {
  overflow-x: clip;
}
.band {
  position: relative;
}
.code {
  float: right;
  width: clamp(5.5rem, 4rem + 6vw, 9rem);
  aspect-ratio: 1;
  margin: -0.5rem 0 1rem 1.5rem;
  background: var(--tomato);
  color: var(--navy);
  font-size: clamp(1.6rem, 1.1rem + 2vw, 2.75rem);
  rotate: 8deg;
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
.way {
  display: grid;
  gap: 0.2rem;
  height: 100%;
  min-height: 5rem;
  padding: 1rem 1.25rem;
  border-radius: 1rem;
  background: var(--paper-2);
  text-decoration: none;
  transition: background-color 160ms ease;
}
.way:hover {
  background: color-mix(in srgb, var(--paper-2) 92%, var(--signal));
}
.way-title {
  font-family: var(--font-display);
  font-size: 1.25rem;
  font-weight: 700;
  line-height: 1.25;
  text-decoration-line: underline;
  text-decoration-color: var(--signal);
  text-decoration-thickness: 1.5px;
  text-underline-offset: 0.22em;
}
.way-note {
  font-size: 0.9375rem;
  color: var(--muted);
}
</style>
