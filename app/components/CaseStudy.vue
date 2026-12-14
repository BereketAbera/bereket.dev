<script setup lang="ts">
import { profile } from '~/data/profile'
import { caseStudies, evidenceLabel, evidenceSection, findWork, privateCodeNote } from '~/data/work'

const props = defineProps<{
  slug: string
  /** The three-line summary at the top: the problem, my part, and the result. */
  problem: string
  part: string
  result: string
}>()

const item = findWork(props.slug)
const index = caseStudies.findIndex(w => w.slug === props.slug)
const prev = index > 0 ? caseStudies[index - 1] : undefined
const next = index < caseStudies.length - 1 ? caseStudies[index + 1] : undefined

usePageMeta({
  title: item.metaTitle,
  description: item.metaDescription,
  image: `/og/${item.slug}.png`,
  imageAlt: `Case study: ${item.headline}. ${profile.name}, bereket.dev`,
  type: 'article',
})

const summary = computed(() => [
  { label: 'Problem', text: props.problem, tone: 'tomato' },
  { label: 'My part', text: props.part, tone: 'sun' },
  { label: 'Result', text: props.result, tone: 'mint' },
])

const liveLinks = computed(() => item.links.filter(link => link.kind !== 'repo'))
const repo = computed(() => item.links.find(link => link.kind === 'repo'))

/* The previous and next links nudge towards where they lead, unless the reader asks for less motion. */
const reduced = useReducedMotion()
const nudge = (x: number) => reduced.value ? undefined : { x }
const spring = { type: 'spring', stiffness: 380, damping: 26 } as const
</script>

<template>
  <article class="case">
    <header class="on-cobalt band">
      <div class="wrap relative pt-7 pb-16 lg:pt-10 lg:pb-24">
        <nav
          aria-label="Breadcrumb"
          class="text-[0.9375rem] text-on-cobalt-muted"
        >
          <ol class="flex flex-wrap items-center gap-x-2.5 gap-y-1">
            <li>
              <NuxtLink
                :to="evidenceSection[item.evidence].to"
                class="inline-flex min-h-6 items-center text-cream"
              >
                {{ evidenceSection[item.evidence].label }}
              </NuxtLink>
            </li>
            <li aria-hidden="true">
              /
            </li>
            <li aria-current="page">
              {{ item.title }}
            </li>
          </ol>
        </nav>

        <p class="chip mt-8 lg:mt-10">
          <span
            aria-hidden="true"
            class="chip-dot"
            :class="{ hollow: item.evidence === 'product' }"
          />{{ evidenceLabel[item.evidence] }}
        </p>
        <h1 class="display mt-5 max-w-[54rem] text-[clamp(2.25rem,1.4rem+3vw,3.875rem)] text-cream">
          {{ item.headline }}
        </h1>
        <p class="mt-6 max-w-[42rem] text-[1.125rem] leading-[1.6] text-on-cobalt-muted sm:text-[1.25rem]">
          {{ item.summary }}
        </p>
      </div>
      <span
        class="tape band-tape"
        aria-hidden="true"
      />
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

    <div class="wrap case-grid pt-12 pb-20 lg:pt-16 lg:pb-24">
      <aside
        aria-label="Project facts"
        class="case-facts self-start"
      >
        <span
          class="tape facts-tape"
          aria-hidden="true"
        />
        <dl class="text-[0.9375rem] leading-snug">
          <div class="fact">
            <dt>Status</dt>
            <dd>
              <StatusMark :kind="item.evidence" />
              <span class="mt-1 block">{{ item.status }}</span>
              <span
                v-if="item.statusNote"
                class="mt-1 block text-muted"
              >{{ item.statusNote }}</span>
            </dd>
          </div>
          <div class="fact">
            <dt>When</dt>
            <dd class="tabular-nums">
              {{ item.period }}
            </dd>
          </div>
          <div
            v-if="item.foundation"
            class="fact"
          >
            <dt>Built on</dt>
            <dd>
              <ExtLink :href="item.foundation.href">{{ item.foundation.name }}</ExtLink>
              <span class="mt-1 block text-muted">{{ item.foundation.license }} license. {{ item.foundation.note }}</span>
            </dd>
          </div>
          <div
            v-if="liveLinks.length"
            class="fact"
          >
            <dt>See it</dt>
            <dd>
              <ul class="space-y-1">
                <li
                  v-for="link in liveLinks"
                  :key="link.href"
                >
                  <ExtLink :href="link.href">{{ link.label }}</ExtLink>
                </li>
              </ul>
            </dd>
          </div>
          <div class="fact">
            <dt>Code</dt>
            <dd>
              <ExtLink
                v-if="repo"
                :href="repo.href"
              >{{ repo.label }}</ExtLink>
              <template v-else>
                {{ privateCodeNote[item.evidence] }}
              </template>
            </dd>
          </div>
        </dl>
      </aside>

      <div class="min-w-0">
        <dl class="brief max-w-[44rem]">
          <div
            v-for="row in summary"
            :key="row.label"
            class="brief-row"
          >
            <dt class="brief-label">
              <span
                aria-hidden="true"
                class="brief-dot"
                :class="row.tone"
              />{{ row.label }}
            </dt>
            <dd class="text-[1.0625rem] leading-[1.6]">
              {{ row.text }}
            </dd>
          </div>
        </dl>

        <div class="prose case-prose mt-12">
          <slot />
        </div>

        <section
          v-if="item.built.length"
          class="mt-16 max-w-[44rem]"
          aria-labelledby="built-title"
        >
          <h2
            id="built-title"
            class="font-display text-[clamp(1.5rem,1.25rem+0.9vw,1.875rem)] leading-tight font-bold tracking-[-0.012em]"
          >
            What each technology did
          </h2>
          <dl class="mt-5 border-t-2 border-ink">
            <div
              v-for="note in item.built"
              :key="note.tech"
              class="grid gap-1 border-b border-hair py-3.5 sm:grid-cols-[11rem_minmax(0,1fr)] sm:gap-5"
            >
              <dt class="font-semibold">
                {{ note.tech }}
              </dt>
              <dd class="leading-[1.55]">
                {{ note.enabled }}
              </dd>
            </div>
          </dl>
        </section>

        <section
          v-if="item.evidence === 'employer'"
          class="left-out mt-14 max-w-[40rem] text-[0.9375rem] leading-[1.6] text-muted"
          aria-labelledby="left-out"
        >
          <h2
            id="left-out"
            class="font-display text-[0.8125rem] font-bold tracking-[0.08em] text-ink uppercase"
          >
            What is left out
          </h2>
          <p class="mt-2">
            Acelab's code and data are private, so this page covers my part and what shipped. Colleague, customer and internal tool names are left out on purpose. I am glad to go deeper in an interview.
          </p>
        </section>

        <nav
          aria-label="More case studies"
          class="mt-16 grid max-w-[44rem] gap-4 sm:grid-cols-2"
        >
          <Motion
            v-if="prev"
            :while-hover="nudge(-4)"
            :transition="spring"
          >
            <NuxtLink
              :to="`/work/${prev.slug}`"
              class="pager group"
            >
              <span class="pager-label"><span aria-hidden="true">← </span>Previous</span>
              <span class="pager-title">{{ prev.title }}</span>
            </NuxtLink>
          </Motion>
          <span v-else />
          <Motion
            :while-hover="nudge(4)"
            :transition="spring"
          >
            <NuxtLink
              v-if="next"
              :to="`/work/${next.slug}`"
              class="pager group sm:text-right"
            >
              <span class="pager-label">Next<span aria-hidden="true"> →</span></span>
              <span class="pager-title">{{ next.title }}</span>
            </NuxtLink>
            <NuxtLink
              v-else
              to="/#work"
              class="pager group sm:text-right"
            >
              <span class="pager-label">Back to</span>
              <span class="pager-title">All projects</span>
            </NuxtLink>
          </Motion>
        </nav>
      </div>
    </div>
  </article>
</template>

<style scoped>
/* Clip, not hidden: tilted prints and tape never cause sideways scrolling, and the facts card can still stick. */
.case {
  overflow-x: clip;
}

/* ---------- The cobalt title band ---------- */
.band {
  position: relative;
}
.chip {
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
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
.chip-dot {
  width: 0.6rem;
  height: 0.6rem;
  border-radius: 50%;
  background: var(--navy);
}
.chip-dot.hollow {
  background: transparent;
  border: 2px solid var(--navy);
}
.band-tape {
  bottom: -0.35rem;
  left: max(0.5rem, calc(50% - 40rem));
  z-index: 2;
  rotate: -14deg;
}
@media (width < 48rem) {
  .band-tape {
    display: none;
  }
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

/* ---------- The reading area ---------- */
.case-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  row-gap: 2.5rem;
}
@media (width >= 64rem) {
  .case-grid {
    grid-template-columns: 15rem minmax(0, 1fr);
    column-gap: 3.5rem;
  }
}
@media (width >= 80rem) {
  .case-grid {
    grid-template-columns: 16.5rem minmax(0, 1fr);
    column-gap: 5rem;
  }
}

.case-facts {
  position: relative;
  padding: 0.6rem 1.25rem 0.35rem;
  border-radius: 1rem;
  background: var(--paper-2);
}
.facts-tape {
  top: -0.7rem;
  left: 1rem;
  width: 4.5rem;
  rotate: -6deg;
}
/* Sticky only where the whole facts card fits on screen; on shorter windows it scrolls with the page. */
@media (width >= 64rem) and (height >= 58rem) {
  .case-facts {
    position: sticky;
    top: 1.5rem;
  }
}
.fact {
  display: grid;
  gap: 0.3rem;
  padding-block: 0.8rem;
}
.fact + .fact {
  border-top: 1px solid var(--hair);
}
@media (width >= 40rem) and (width < 64rem) {
  .fact {
    grid-template-columns: 7rem minmax(0, 1fr);
    gap: 1.25rem;
  }
}
.fact dt,
.brief-label {
  font-family: var(--font-display);
  font-size: 0.8125rem;
  font-weight: 700;
  line-height: 1.3;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--muted);
}
.fact dt {
  padding-top: 0.1rem;
}

/* Problem, my part, result. */
.brief {
  border-top: 2px solid var(--ink);
}
.brief-row {
  display: grid;
  gap: 0.35rem;
  padding-block: 1rem;
  border-bottom: 1px solid var(--hair);
}
@media (width >= 40rem) {
  .brief-row {
    grid-template-columns: 7.5rem minmax(0, 1fr);
    gap: 1.25rem;
  }
}
.brief-label {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  align-self: start;
  padding-top: 0.25rem;
  color: var(--ink);
}
.brief-dot {
  width: 0.6rem;
  height: 0.6rem;
  border-radius: 50%;
  flex-shrink: 0;
}
.brief-dot.tomato {
  background: var(--tomato);
}
.brief-dot.sun {
  background: var(--sun);
  box-shadow: inset 0 0 0 1px rgb(20 26 60 / 0.25);
}
.brief-dot.mint {
  background: var(--mint);
  box-shadow: inset 0 0 0 1px rgb(20 26 60 / 0.2);
}

.case-prose :deep(h2) {
  font-weight: 700;
  letter-spacing: -0.015em;
}
.case-prose :deep(h3) {
  font-weight: 700;
}

.left-out {
  padding: 1rem 1.15rem;
  border: 1.5px dashed var(--hair);
  border-radius: 0.75rem;
}

/* Previous and next. */
.pager {
  display: grid;
  gap: 0.3rem;
  height: 100%;
  min-height: 5.5rem;
  padding: 1rem 1.25rem;
  border-radius: 1rem;
  background: var(--paper-2);
  text-decoration: none;
  transition: background-color 160ms ease;
}
.pager:hover {
  background: color-mix(in srgb, var(--paper-2) 92%, var(--signal));
}
.pager-label {
  font-family: var(--font-display);
  font-size: 0.8125rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--muted);
}
.pager-title {
  font-family: var(--font-display);
  font-size: 1.25rem;
  font-weight: 700;
  line-height: 1.25;
  text-wrap: balance;
  text-decoration-line: underline;
  text-decoration-color: var(--signal);
  text-decoration-thickness: 1.5px;
  text-underline-offset: 0.22em;
}
.pager:hover .pager-title {
  text-decoration-thickness: 2.5px;
}
</style>
