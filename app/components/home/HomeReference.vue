<script setup lang="ts">
import { referenceHomeIntro } from '~/data/home'
import { mailtoWith } from '~/data/profile'
import { referenceBuilds, referenceTopics } from '~/data/reference'
import type { ReferenceTopic } from '~/data/types'

type Filter = ReferenceTopic | 'all'

const filters = computed(() => [
  { id: 'all' as Filter, label: 'All', count: referenceBuilds.length },
  ...referenceTopics.map(topic => ({ id: topic.id as Filter, label: topic.label, count: referenceBuilds.filter(item => item.topic === topic.id).length })),
])
const active = ref<Filter>('all')
const shown = computed(() => active.value === 'all' ? referenceBuilds : referenceBuilds.filter(item => item.topic === active.value))
const status = computed(() => {
  const label = filters.value.find(filter => filter.id === active.value)?.label
  return active.value === 'all' ? `Showing all ${shown.value.length} reference builds` : `Showing ${shown.value.length} reference builds: ${label}`
})

/** Each print lands at its own small angle, and straightens when you point at it. */
const tilt = [-2.2, 1.6, -1.2, 2, -1.6, 1.1, -2, 1.4]
const tiltOf = (slug: string) => tilt[referenceBuilds.findIndex(item => item.slug === slug) % tilt.length] ?? 0

const cards = computed(() => shown.value.map(item => ({
  item,
  shot: item.shots[0] ? { ...shotSources(item.shots[0]), ...item.shots[0] } : undefined,
  stack: item.stack.split(', ').slice(0, 4).join(' · '),
  rotate: tiltOf(item.slug),
})))

const spring = { type: 'spring', stiffness: 260, damping: 24 } as const
</script>

<template>
  <section
    id="reference-builds"
    class="wrap pt-24 lg:pt-32"
    aria-labelledby="reference-builds-title"
  >
    <h2
      id="reference-builds-title"
      class="display text-[clamp(2.5rem,1.6rem+2.8vw,4rem)]"
    >
      Reference builds
    </h2>
    <p class="mt-3 max-w-[44rem] text-[1.0625rem] text-on-cobalt-muted">
      {{ referenceHomeIntro }}
    </p>

    <LayoutGroup>
      <div
        class="mt-8 flex flex-wrap gap-2"
        role="group"
        aria-label="Filter reference builds by topic"
      >
        <button
          v-for="filter in filters"
          :key="filter.id"
          type="button"
          class="chip"
          :aria-pressed="active === filter.id"
          @click="active = filter.id"
        >
          <Motion
            v-if="active === filter.id"
            layout-id="reference-chip"
            class="chip-bg"
            aria-hidden="true"
            :transition="{ type: 'spring', stiffness: 420, damping: 34 }"
          />
          <span class="relative">{{ filter.label }} <span class="count">{{ filter.count }}</span></span>
        </button>
      </div>
      <p
        class="visually-hidden"
        aria-live="polite"
      >
        {{ status }}
      </p>

      <ul class="mt-12 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence
          mode="popLayout"
          :initial="false"
        >
          <Motion
            v-for="card in cards"
            :key="card.item.slug"
            as="li"
            layout
            :initial="{ opacity: 0, scale: 0.85, y: 24 }"
            :animate="{ opacity: 1, scale: 1, y: 0 }"
            :exit="{ opacity: 0, scale: 0.85, y: 24 }"
            :transition="spring"
          >
            <Motion
              as="article"
              class="build"
              :aria-labelledby="`build-${card.item.slug}`"
              initial="rest"
              animate="rest"
              while-hover="lift"
            >
              <Motion
                class="print"
                :variants="{ rest: { rotate: card.rotate, y: 0, scale: 1 }, lift: { rotate: 0, y: -8, scale: 1.02 } }"
                :transition="spring"
              >
                <span
                  class="tape"
                  :class="card.rotate > 0 ? 'tape-r' : 'tape-l'"
                  aria-hidden="true"
                />
                <img
                  v-if="card.shot"
                  :src="card.shot.src"
                  :srcset="card.shot.srcset"
                  sizes="(width >= 80rem) 24rem, (width >= 64rem) 30vw, (width >= 40rem) 45vw, 90vw"
                  :width="card.shot.width"
                  :height="card.shot.height"
                  :alt="card.shot.alt"
                  loading="lazy"
                  decoding="async"
                >
                <Motion
                  class="sticker live"
                  aria-hidden="true"
                  :variants="{ rest: { rotate: -12, scale: 1 }, lift: { rotate: 8, scale: 1.12 } }"
                  :transition="{ type: 'spring', stiffness: 300, damping: 12 }"
                >
                  Live
                </Motion>
              </Motion>
              <div class="caption">
                <h3
                  :id="`build-${card.item.slug}`"
                  class="display text-[1.6rem] font-[750]"
                >
                  {{ card.item.title }}
                </h3>
                <p class="mt-1.5 text-[1rem] leading-snug text-on-cobalt-muted">
                  {{ card.item.short }}
                </p>
                <p class="mt-2 font-mono text-[0.78rem] text-on-cobalt-muted">
                  <span class="visually-hidden">Built with: </span>{{ card.stack }}
                </p>
                <p class="mt-3 flex gap-5 font-semibold">
                  <ExtLink
                    v-for="link in card.item.links"
                    :key="link.href"
                    :href="link.href"
                    class="inline-flex min-h-8 items-center text-cream"
                  >{{ link.label }}<span class="visually-hidden">: {{ card.item.title }}</span></ExtLink>
                </p>
              </div>
            </Motion>
          </Motion>
        </AnimatePresence>
        <Motion
          as="li"
          layout
          :transition="spring"
          class="relative self-start sm:mt-2"
        >
          <span
            class="tape tape-l"
            aria-hidden="true"
          />
          <Motion
            class="ask"
            :while-hover="{ y: -6 }"
            :transition="spring"
          >
            <p class="display text-[1.75rem] font-[750]">
              Want one of these for your product?
            </p>
            <p class="mt-3 text-[1.05rem] leading-snug">
              Tell me the problem, and I'll say plainly how I'd build it.
            </p>
            <p class="mt-5 font-semibold">
              <a :href="mailtoWith('A project')">Email me about a project</a>
            </p>
          </Motion>
        </Motion>
      </ul>
    </LayoutGroup>
  </section>
</template>

<style scoped>
.chip {
  position: relative;
  min-height: 2.75rem;
  padding: 0.5rem 1.15rem;
  border: 1.5px solid rgb(247 242 232 / 0.55);
  border-radius: 999px;
  font-weight: 600;
  font-size: 0.98rem;
  color: var(--cream);
  transition: color 200ms ease, border-color 200ms ease;
}
.chip:hover {
  border-color: var(--cream);
}
.chip[aria-pressed="true"] {
  color: var(--navy);
  border-color: var(--cream);
}
.chip-bg {
  position: absolute;
  inset: -1.5px;
  border-radius: 999px;
  background: var(--cream);
}
.count {
  margin-left: 0.2rem;
  font-family: var(--font-mono);
  font-size: 0.8rem;
  opacity: 0.75;
}

.print {
  position: relative;
  padding: 0.55rem;
  background: #fff;
  box-shadow: 0 18px 36px rgb(8 16 80 / 0.4), 0 2px 5px rgb(8 16 80 / 0.25);
}
.print img {
  display: block;
  width: 100%;
  height: auto;
  aspect-ratio: 16 / 10;
  object-fit: cover;
  object-position: top left;
}
.tape-l {
  top: -0.8rem;
  left: -1.2rem;
  rotate: -32deg;
}
.tape-r {
  top: -0.8rem;
  right: -1.2rem;
  rotate: 32deg;
}
.live {
  position: absolute;
  right: -0.9rem;
  bottom: -0.9rem;
  width: 3.6rem;
  aspect-ratio: 1;
  background: var(--tomato-ink);
  color: #fff;
  font-size: 1rem;
}
.caption {
  padding: 1.4rem 0.25rem 0;
}
@media (width < 40rem) {
  .live {
    right: -0.3rem;
  }
}
.ask {
  display: flex;
  flex-direction: column;
  justify-content: center;
  min-height: 14rem;
  padding: 1.75rem;
  background: var(--sun);
  color: var(--navy);
  box-shadow: 0 18px 36px rgb(8 16 80 / 0.4);
}
.ask a {
  color: var(--navy);
  text-decoration-color: var(--navy);
}
.ask :focus-visible {
  outline-color: var(--navy);
}
</style>
