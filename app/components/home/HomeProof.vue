<script setup lang="ts">
import { proof } from '~/data/home'
</script>

<template>
  <section
    class="relative z-10"
    aria-label="In short"
  >
    <span
      class="tape tape-proof"
      aria-hidden="true"
    />
    <div class="band card-cream">
      <ul class="wrap grid grid-cols-2 gap-x-6 gap-y-8 py-12 md:grid-cols-3 lg:grid-cols-5 lg:gap-x-0 lg:py-14">
        <ScrollReveal
          v-for="(item, i) in proof"
          :key="item.figure"
          as="li"
          class="item"
          :class="{ last: i === proof.length - 1 }"
          :delay="i * 0.07"
          :y="22"
        >
          <p class="figure display">
            {{ item.figure }}
          </p>
          <p class="mt-2 text-[1rem] leading-snug text-navy-muted">
            {{ item.line }}
          </p>
          <p class="mt-auto pt-4 text-[0.95rem] font-semibold">
            <NuxtLink
              v-if="'to' in item.link"
              :to="item.link.to"
              class="text-cobalt no-underline hover:underline"
            >{{ item.link.label }} <span aria-hidden="true">→</span><span class="visually-hidden">: {{ item.figure }}</span></NuxtLink>
            <ExtLink
              v-else
              :href="item.link.href"
              class="text-cobalt no-underline hover:underline"
            >{{ item.link.label }}<span class="visually-hidden">: {{ item.figure }}</span></ExtLink>
          </p>
          <Motion
            v-if="i === proof.length - 1"
            class="sticker live"
            aria-hidden="true"
            :style="{ rotate: -14 }"
            :while-hover="{ rotate: 8, scale: 1.12 }"
            :transition="{ type: 'spring', stiffness: 260, damping: 14 }"
          >
            Live
          </Motion>
        </ScrollReveal>
      </ul>
    </div>
  </section>
</template>

<style scoped>
/* Torn paper: a ragged top and bottom edge cut with a polygon. */
.band {
  clip-path: polygon(0% 6px, 4% 0%, 9% 5px, 14% 1px, 19% 7px, 25% 2px, 31% 6px, 37% 0%, 43% 5px, 49% 1px, 55% 7px, 61% 2px, 67% 6px, 73% 0%, 79% 5px, 85% 2px, 91% 7px, 96% 1px, 100% 5px, 100% calc(100% - 4px), 95% 100%, 89% calc(100% - 6px), 83% calc(100% - 1px), 77% calc(100% - 7px), 71% calc(100% - 2px), 65% calc(100% - 6px), 59% 100%, 53% calc(100% - 5px), 47% calc(100% - 1px), 41% calc(100% - 7px), 35% calc(100% - 2px), 29% calc(100% - 6px), 23% 100%, 17% calc(100% - 5px), 11% calc(100% - 1px), 5% calc(100% - 6px), 0% calc(100% - 2px));
}
.tape-proof {
  left: clamp(0.5rem, 3vw, 3rem);
  top: -0.9rem;
  z-index: 2;
  width: 7rem;
  rotate: -28deg;
}
.item {
  position: relative;
  display: flex;
  flex-direction: column;
}
@media (width >= 64rem) {
  .item {
    padding-inline: 1.5rem;
  }
  .item:first-child {
    padding-left: 0;
  }
  .item + .item {
    border-left: 2px dotted rgb(20 26 60 / 0.25);
  }
}
@media (width < 64rem) {
  .item.last {
    grid-column: 1 / -1;
  }
}
.figure {
  font-size: clamp(1.45rem, 1.15rem + 0.6vw, 1.8rem);
  font-weight: 750;
  line-height: 1.05;
  color: var(--navy);
}
.live {
  position: absolute;
  right: 0.5rem;
  bottom: -0.6rem;
  width: 4.25rem;
  aspect-ratio: 1;
  background: var(--tomato-ink);
  color: #fff;
  font-size: 1.15rem;
}
@media (width < 64rem) {
  .live {
    right: 0;
    bottom: auto;
    top: -0.5rem;
  }
}
</style>
