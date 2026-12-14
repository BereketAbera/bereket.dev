<script setup lang="ts">
import { alsoBuilt, selected, selectedIntro } from '~/data/home'
import { findWork } from '~/data/work'

/** Enderase has no screenshot in the data (its case study shows a gallery), so its card names one. */
const enderaseImage = {
  src: '/img/enderase/w2-provider-profile-desktop-lg.webp',
  srcset: '/img/enderase/w2-provider-profile-desktop.webp 960w, /img/enderase/w2-provider-profile-desktop-lg.webp 1440w',
  width: 1440,
  height: 900,
  alt: 'Enderase web app on a desktop: a provider profile with rating, rate and availability, and a form to request a booking.',
}

const cards = selected.map((card) => {
  const item = findWork(card.slug)
  const shot = item.cover ?? item.shots[0]
  const live = item.links.find(link => link.kind === 'live')
  return {
    ...card,
    title: item.title,
    to: item.caseStudy ? `/work/${item.slug}` : undefined,
    href: item.caseStudy ? undefined : live?.href,
    action: item.caseStudy ? 'Case study' : (live?.label ?? 'Open'),
    image: shot ? { ...shotSources(shot), width: shot.width, height: shot.height, alt: shot.alt } : enderaseImage,
    large: item.weight === 'lead' || item.weight === 'feature',
  }
})
const lead = cards.filter(card => card.large)
const rest = cards.filter(card => !card.large)

const chipTone: Record<string, string> = {
  'On npm': 'bg-[#fde3dc] text-[#a3301b]',
  'Running on my server': 'bg-[#d8f5e8] text-mint-ink',
  'In development': 'bg-[#fff1bf] text-navy',
  'Live game': 'bg-[#d8f5e8] text-mint-ink',
}
const hover = { y: -8, rotate: -0.6, boxShadow: '0 26px 50px rgb(8 16 80 / 0.42)' }
const spring = { type: 'spring', stiffness: 300, damping: 22 } as const
</script>

<template>
  <section
    id="work"
    class="wrap pt-24 lg:pt-32"
    aria-labelledby="work-title"
  >
    <div class="flex flex-wrap items-end justify-between gap-x-10 gap-y-3">
      <h2
        id="work-title"
        class="display text-[clamp(2.5rem,1.6rem+2.8vw,4rem)]"
      >
        Selected work
      </h2>
      <p class="max-w-[30rem] text-[1.0625rem] text-on-cobalt-muted">
        {{ selectedIntro }}
      </p>
    </div>

    <ul class="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      <ScrollReveal
        v-for="(card, i) in lead"
        :key="card.slug"
        as="li"
        :delay="i * 0.08"
        :rotate="i % 2 ? 1.5 : -1.5"
        :class="{ 'md:col-span-2 lg:col-span-1': i === lead.length - 1 && lead.length % 2 === 1 }"
      >
        <Motion
          as="article"
          class="card card-cream"
          :aria-labelledby="`work-${card.slug}`"
          :while-hover="hover"
          :transition="spring"
        >
          <div class="shot">
            <img
              :src="card.image.src"
              :srcset="card.image.srcset"
              sizes="(width >= 80rem) 26rem, (width >= 64rem) 30vw, (width >= 48rem) 46vw, 92vw"
              :width="card.image.width"
              :height="card.image.height"
              :alt="card.image.alt"
              loading="lazy"
              decoding="async"
            >
          </div>
          <div class="body">
            <div class="flex items-center justify-between gap-3">
              <span
                class="chip"
                :class="chipTone[card.chip]"
              ><span
                class="chip-dot"
                aria-hidden="true"
              />{{ card.chip }}</span>
            </div>
            <h3
              :id="`work-${card.slug}`"
              class="title display"
            >
              <NuxtLink
                v-if="card.to"
                :to="card.to"
                class="stretched no-underline"
              >{{ card.title }}</NuxtLink>
              <a
                v-else
                :href="card.href"
                target="_blank"
                rel="noopener"
                class="stretched no-underline"
              >{{ card.title }}<span class="visually-hidden"> (opens in a new tab)</span></a>
            </h3>
            <p class="mt-2 text-[1.0625rem] leading-[1.55] text-navy-muted">
              {{ card.line }}
            </p>
            <p class="stack">
              <span class="visually-hidden">Built with: </span>{{ card.stack.join(' · ') }}
            </p>
            <p
              class="action"
              aria-hidden="true"
            >
              {{ card.action }} <span class="arrow">→</span>
            </p>
          </div>
        </Motion>
      </ScrollReveal>
    </ul>

    <ul class="mt-6 grid gap-6 lg:grid-cols-2">
      <ScrollReveal
        v-for="(card, i) in rest"
        :key="card.slug"
        as="li"
        :delay="i * 0.08"
        :rotate="i % 2 ? 1.2 : -1.2"
      >
        <Motion
          as="article"
          class="card card-cream wide"
          :aria-labelledby="`work-${card.slug}`"
          :while-hover="hover"
          :transition="spring"
        >
          <div class="shot">
            <img
              :src="card.image.src"
              :srcset="card.image.srcset"
              sizes="(width >= 80rem) 17rem, (width >= 64rem) 20vw, (width >= 40rem) 40vw, 92vw"
              :width="card.image.width"
              :height="card.image.height"
              :alt="card.image.alt"
              loading="lazy"
              decoding="async"
            >
          </div>
          <div class="body">
            <span
              class="chip self-start"
              :class="chipTone[card.chip]"
            ><span
              class="chip-dot"
              aria-hidden="true"
            />{{ card.chip }}</span>
            <h3
              :id="`work-${card.slug}`"
              class="title display"
            >
              <NuxtLink
                v-if="card.to"
                :to="card.to"
                class="stretched no-underline"
              >{{ card.title }}</NuxtLink>
              <a
                v-else
                :href="card.href"
                target="_blank"
                rel="noopener"
                class="stretched no-underline"
              >{{ card.title }}<span class="visually-hidden"> (opens in a new tab)</span></a>
            </h3>
            <p class="mt-2 text-[1rem] leading-[1.55] text-navy-muted">
              {{ card.line }}
            </p>
            <p class="stack">
              <span class="visually-hidden">Built with: </span>{{ card.stack.join(' · ') }}
            </p>
            <p
              class="action"
              aria-hidden="true"
            >
              {{ card.action }} <span class="arrow">{{ card.to ? '→' : '↗' }}</span>
            </p>
          </div>
        </Motion>
      </ScrollReveal>
    </ul>

    <!-- id="projects": the GitHub profile links Awushi Cloudgarden to /#projects, the old section's id. -->
    <p
      id="projects"
      class="mt-8 scroll-mt-8 text-[1.0625rem] text-on-cobalt-muted"
    >
      Also: {{ alsoBuilt.label }}, {{ alsoBuilt.what }}.
      <ExtLink
        :href="alsoBuilt.href"
        class="font-semibold text-cream"
      >Play it<span class="visually-hidden">: {{ alsoBuilt.label }}</span></ExtLink>
    </p>
  </section>
</template>

<style scoped>
.card {
  position: relative;
  display: flex;
  flex-direction: column;
  height: 100%;
  padding: 0.75rem;
  border-radius: 0.9rem;
  box-shadow: 0 14px 34px rgb(8 16 80 / 0.32);
}
.shot {
  overflow: hidden;
  border-radius: 0.5rem;
  background: var(--cream-2);
  aspect-ratio: 16 / 10;
}
.shot img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: top left;
  transition: scale 500ms cubic-bezier(0.2, 0.8, 0.2, 1);
}
.card:hover .shot img {
  scale: 1.04;
}
.body {
  display: flex;
  flex: 1;
  flex-direction: column;
  padding: 1.1rem 0.6rem 0.5rem;
}
.title {
  margin-top: 0.9rem;
  font-size: clamp(1.75rem, 1.4rem + 0.9vw, 2.1rem);
  font-weight: 750;
  color: var(--navy);
}
.stretched::after {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: 0.9rem;
}
.stretched:focus-visible {
  outline: none;
}
.stretched:focus-visible::after {
  outline: 3px solid var(--sun);
  outline-offset: 4px;
}
.chip {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  padding: 0.3rem 0.8rem;
  border-radius: 999px;
  font-size: 0.875rem;
  font-weight: 600;
}
.chip-dot {
  width: 0.5rem;
  height: 0.5rem;
  border-radius: 999px;
  background: currentColor;
}
.stack {
  margin-top: auto;
  padding-top: 1.1rem;
  font-family: var(--font-mono);
  font-size: 0.8rem;
  color: var(--navy-muted);
}
.action {
  margin-top: 0.9rem;
  font-weight: 650;
  color: var(--cobalt);
}
.arrow {
  display: inline-block;
  transition: translate 200ms ease;
}
.card:hover .arrow {
  translate: 0.25rem 0;
}

@media (width >= 40rem) {
  .wide {
    display: grid;
    grid-template-columns: minmax(0, 0.95fr) minmax(0, 1fr);
    gap: 0.5rem;
  }
  .wide .shot {
    aspect-ratio: auto;
    height: 100%;
    min-height: 15rem;
  }
  .wide .shot img {
    object-position: center top;
  }
  .wide .body {
    padding: 0.6rem 0.75rem 0.5rem;
  }
  .wide .title {
    margin-top: 0.75rem;
  }
}
</style>
