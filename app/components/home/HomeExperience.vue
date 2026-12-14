<script setup lang="ts">
import { experience } from '~/data/experience'
import { experienceHighlights, experienceLead } from '~/data/home'
import { profile } from '~/data/profile'

const [acelab, ...earlier] = experience

/** "Late 2021" and "2021" both read as 2021 in the one-line list. */
const year = (value?: string | null) => value?.match(/\d{4}/)?.[0] ?? ''
const span = (start: string, end?: string | null) => {
  const from = year(start)
  const to = year(end)
  return !to || to === from ? from : `${from} to ${to}`
}
const earlierLine = earlier.map(role => `${role.org} (${span(role.start, role.end)})`).join(' · ')
</script>

<template>
  <section
    id="experience"
    class="wrap pt-24 lg:pt-32"
    aria-labelledby="experience-title"
  >
    <h2
      id="experience-title"
      class="display text-[clamp(2.5rem,1.6rem+2.8vw,4rem)]"
    >
      Experience
    </h2>

    <ScrollReveal class="relative mt-10">
      <span
        class="tape tape-exp"
        aria-hidden="true"
      />
      <article
        class="sheet-card card-cream"
        aria-labelledby="role-acelab"
      >
        <div class="grid gap-x-12 gap-y-6 lg:grid-cols-[17rem_minmax(0,1fr)]">
          <div>
            <h3
              id="role-acelab"
              class="display text-[2.4rem] font-[800]"
            >
              {{ acelab?.org }}
            </h3>
            <p class="mt-1 text-[1.125rem] font-semibold">
              {{ acelab?.title }}
            </p>
            <p class="mt-1 text-[1rem] text-navy-muted">
              May 2023 to Oct 2026 · Remote
            </p>
            <p class="stamp mt-5">
              3.5 years on one B2B product
            </p>
          </div>
          <div>
            <p class="text-[1.125rem] leading-[1.6]">
              {{ experienceLead }}
            </p>
            <ul class="points mt-5">
              <li
                v-for="point in experienceHighlights"
                :key="point"
              >
                {{ point }}
              </li>
            </ul>
            <p class="mt-6 flex flex-wrap gap-x-6 gap-y-2 font-semibold">
              <NuxtLink
                to="/work/acelab"
                class="text-cobalt"
              >The Acelab case study</NuxtLink>
              <NuxtLink
                to="/resume"
                class="text-cobalt"
              >Full résumé</NuxtLink>
              <a
                :href="profile.resumePdf"
                class="text-cobalt"
                download
              >Résumé as a PDF</a>
            </p>
          </div>
        </div>
      </article>
    </ScrollReveal>

    <p class="mt-8 max-w-[60rem] text-[1rem] leading-[1.7] text-on-cobalt-muted">
      <span class="font-semibold text-cream">Earlier:</span> {{ earlierLine }} · BSc Software Engineering, Addis Ababa University.
    </p>
  </section>
</template>

<style scoped>
.sheet-card {
  padding: clamp(1.5rem, 1rem + 2vw, 2.75rem);
  border-radius: 0.35rem;
  box-shadow: 0 18px 40px rgb(8 16 80 / 0.32);
}
.tape-exp {
  top: -0.8rem;
  left: 50%;
  z-index: 1;
  width: 8rem;
  translate: -50% 0;
  rotate: -2deg;
}
.stamp {
  display: inline-block;
  padding: 0.45rem 0.9rem;
  border: 2px solid var(--cobalt);
  border-radius: 0.3rem;
  color: var(--cobalt);
  font-weight: 650;
  font-size: 0.95rem;
  rotate: -3deg;
}
.points {
  display: grid;
  gap: 0.7rem;
}
.points li {
  position: relative;
  padding-left: 1.6rem;
  font-size: 1.0625rem;
  line-height: 1.55;
}
.points li::before {
  content: "";
  position: absolute;
  left: 0.2rem;
  top: 0.55em;
  width: 0.6rem;
  height: 0.6rem;
  border-radius: 999px;
  background: var(--tomato);
}
</style>
