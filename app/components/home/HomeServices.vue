<script setup lang="ts">
import { services, servicesIntro, steps } from '~/data/home'

/** The dashed line between the steps draws itself as the section scrolls past. */
const track = useTemplateRef<HTMLElement>('track')
const { scrollYProgress } = useScroll({ target: track, offset: ['start 85%', 'end 60%'] })
const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 24 })
const reduced = useReducedMotion()

const badge = ['bg-sun text-navy', 'bg-cream text-navy', 'bg-mint text-navy', 'bg-sun text-navy']
</script>

<template>
  <section
    id="services"
    class="wrap pt-24 lg:pt-32"
    aria-labelledby="services-title"
  >
    <div class="flex flex-wrap items-end justify-between gap-x-10 gap-y-3">
      <h2
        id="services-title"
        class="display text-[clamp(2.5rem,1.6rem+2.8vw,4rem)]"
      >
        Ways to work with me
      </h2>
      <p class="max-w-[30rem] text-[1.0625rem] text-on-cobalt-muted">
        {{ servicesIntro }}
      </p>
    </div>

    <ul class="mt-10 grid gap-6 md:grid-cols-2">
      <ScrollReveal
        v-for="(service, i) in services"
        :key="service.title"
        as="li"
        :delay="(i % 2) * 0.08"
        class="relative"
      >
        <span
          class="tape"
          :class="i % 2 ? 'tape-r' : 'tape-l'"
          aria-hidden="true"
        />
        <article class="card card-cream">
          <span
            class="num"
            :class="i % 2 ? 'bg-sun' : 'bg-tomato-ink text-white'"
            aria-hidden="true"
          >0{{ i + 1 }}</span>
          <h3 class="display text-[clamp(1.45rem,1.2rem+0.7vw,1.85rem)] font-[750]">
            {{ service.title }}
          </h3>
          <p class="mt-2.5 text-[1.0625rem] leading-[1.55] text-navy-muted">
            {{ service.line }}
          </p>
          <p class="mt-auto pt-5 text-[0.95rem]">
            <span class="mr-1 font-semibold">Proof:</span>
            <template
              v-for="(item, j) in service.proof"
              :key="item.label"
            >
              <NuxtLink
                v-if="'to' in item"
                :to="item.to"
                class="font-semibold text-cobalt"
              >{{ item.label }}</NuxtLink>
              <ExtLink
                v-else
                :href="item.href"
                class="font-semibold text-cobalt"
              >{{ item.label }}</ExtLink><span v-if="j < service.proof.length - 1">, </span>
            </template>
          </p>
        </article>
      </ScrollReveal>
    </ul>

    <h3 class="display mt-20 text-[clamp(1.9rem,1.4rem+1.4vw,2.6rem)]">
      How it goes
    </h3>
    <div
      ref="track"
      class="steps relative mt-8"
    >
      <div
        class="line"
        aria-hidden="true"
      >
        <Motion
          class="line-fill"
          :style="{ scaleX: reduced ? 1 : progress }"
        />
      </div>
      <ol class="grid gap-8 md:grid-cols-2 lg:grid-cols-4 lg:gap-6">
        <ScrollReveal
          v-for="(step, i) in steps"
          :key="step.title"
          as="li"
          class="relative"
          :delay="i * 0.1"
          :y="18"
        >
          <span
            class="badge"
            :class="badge[i]"
            aria-hidden="true"
          >{{ i + 1 }}</span>
          <h4 class="mt-4 text-[1.2rem] leading-snug font-[650]">
            <span class="visually-hidden">Step {{ i + 1 }}: </span>{{ step.title }}
          </h4>
          <p class="mt-1.5 text-[1rem] leading-[1.55] text-on-cobalt-muted">
            {{ step.line }}
          </p>
        </ScrollReveal>
      </ol>
    </div>
  </section>
</template>

<style scoped>
.card {
  display: flex;
  flex-direction: column;
  height: 100%;
  padding: 1.75rem 1.75rem 1.6rem;
  border-radius: 0.35rem;
  box-shadow: 0 14px 34px rgb(8 16 80 / 0.3);
}
.num {
  display: grid;
  place-items: center;
  width: 2.6rem;
  height: 2.6rem;
  margin-bottom: 1rem;
  border-radius: 999px;
  font-family: var(--font-display);
  font-weight: 700;
  font-size: 0.95rem;
  rotate: -8deg;
}
.tape-l {
  top: -0.7rem;
  left: 1.5rem;
  z-index: 1;
  rotate: -5deg;
}
.tape-r {
  top: -0.7rem;
  right: 1.5rem;
  z-index: 1;
  rotate: 6deg;
}
.badge {
  position: relative;
  z-index: 1;
  display: grid;
  place-items: center;
  width: 3rem;
  height: 3rem;
  border-radius: 999px;
  font-family: var(--font-display);
  font-weight: 750;
  font-size: 1.25rem;
  box-shadow: 0 6px 14px rgb(8 16 80 / 0.3);
}
.line {
  position: absolute;
  left: 1.5rem;
  right: 1.5rem;
  top: 1.5rem;
  height: 0;
  border-top: 2px dashed rgb(247 242 232 / 0.35);
}
.line-fill {
  position: absolute;
  inset: -2px 0 auto;
  height: 2px;
  background: var(--sun);
  transform-origin: left center;
}
@media (width < 64rem) {
  .line {
    display: none;
  }
}
</style>
