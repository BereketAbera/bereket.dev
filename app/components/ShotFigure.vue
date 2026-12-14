<script setup lang="ts">
import type { Shot, ShotSource } from '~/data/types'

const props = withDefaults(defineProps<{
  shot: Shot
  /** Size hint for the browser's image choice; match the slot the figure sits in. */
  sizes?: string
  /** Load straight away. Only for an image near the top of the first screen. */
  eager?: boolean
  /** Hide the caption where the surrounding copy already says what the image shows. */
  captionless?: boolean
}>(), {
  sizes: '(width >= 64rem) 58vw, 100vw',
})

/** Every image says where it came from, so a local preview is never mistaken for the live product. */
const sourceLabel: Record<ShotSource, string> = {
  live: 'Live site',
  local: 'Local preview · sample data',
  monitoring: 'Hosted instance',
  reference: 'Fictional data',
}

const widths = computed(() => props.shot.widths ?? [960, 1600])
const src = (width: number) => `/img/projects/${props.shot.file}-${width}.webp`
const srcset = computed(() => widths.value.map(width => `${src(width)} ${width}w`).join(', '))
const largest = computed(() => widths.value[widths.value.length - 1] ?? 1600)

/*
 * A taped print. On wide screens it leans by a small angle picked from the file name, so the
 * server and the browser agree; on narrower screens it stays straight. The caption never leans.
 */
const tilts = [-1, 0.7, -0.5, 1.1]
const tilt = computed(() => tilts[[...props.shot.file].reduce((sum, char) => sum + char.charCodeAt(0), 0) % tilts.length] ?? 0)

/* On hover it straightens and lifts: only where it leans and a pointer can hover, never for reduced motion. */
const reduced = useReducedMotion()
const leaning = ref(false)
let query: MediaQueryList | undefined
const sync = () => (leaning.value = query?.matches ?? false)
onMounted(() => {
  query = window.matchMedia('(min-width: 64rem) and (hover: hover)')
  sync()
  query.addEventListener('change', sync)
})
onBeforeUnmount(() => query?.removeEventListener('change', sync))
const hover = computed(() => leaning.value && !reduced.value ? { rotate: -tilt.value, y: -6 } : undefined)
</script>

<template>
  <figure
    class="shot"
    :class="{ phone: shot.phone }"
    :style="{ '--tilt': `${tilt}deg` }"
  >
    <Motion
      class="print"
      :while-hover="hover"
      :transition="{ type: 'spring', stiffness: 260, damping: 24 }"
    >
      <span
        class="tape"
        aria-hidden="true"
      />
      <img
        :src="src(largest)"
        :srcset="srcset"
        :sizes="sizes"
        :alt="shot.alt"
        :width="shot.width"
        :height="shot.height"
        :loading="eager ? 'eager' : 'lazy'"
        decoding="async"
      >
    </Motion>
    <figcaption>
      <span class="meta">
        <span class="host">{{ shot.host }}</span>
        <span class="source">{{ sourceLabel[shot.source] }}</span>
      </span>
      <template v-if="!captionless">
        {{ shot.caption }}
      </template>
    </figcaption>
  </figure>
</template>

<style scoped>
.shot {
  /* Room above the print for its strip of tape. */
  padding-top: 0.7rem;
}
.print {
  position: relative;
  padding: 0.4rem;
  background: #fffdf8;
  border-radius: 3px;
  box-shadow:
    0 1px 2px rgb(20 26 60 / 0.12),
    0 16px 30px -14px rgb(20 26 60 / 0.38);
  transition: box-shadow 220ms ease;
}
@media (min-width: 40rem) {
  .print {
    padding: 0.6rem;
  }
}
@media (min-width: 64rem) {
  .print {
    rotate: var(--tilt, 0deg);
  }
}
@media (hover: hover) {
  .print:hover {
    box-shadow:
      0 2px 4px rgb(20 26 60 / 0.12),
      0 26px 44px -16px rgb(20 26 60 / 0.45);
  }
}
@media (prefers-color-scheme: dark) {
  .print {
    box-shadow:
      0 1px 2px rgb(0 0 0 / 0.4),
      0 18px 34px -14px rgb(0 0 0 / 0.7);
  }
}
.tape {
  top: -0.85rem;
  left: 50%;
  z-index: 1;
  height: 1.35rem;
  margin-left: -2.75rem;
  rotate: -2.5deg;
}
img {
  display: block;
  width: 100%;
  height: auto;
  outline: 1px solid rgb(20 26 60 / 0.08);
  outline-offset: -1px;
}
.phone .print {
  border-radius: 1.5rem;
}
.phone img {
  border-radius: 1.1rem;
}
figcaption {
  margin-top: 0.85rem;
  font-family: var(--font-sans);
  font-size: 0.9375rem;
  line-height: 1.5;
  color: var(--muted);
  text-wrap: pretty;
}
.meta {
  display: flex;
  flex-wrap: wrap;
  gap: 0.1rem 0.9rem;
  margin-bottom: 0.2rem;
  font-family: var(--font-mono);
  font-size: 0.75rem;
  line-height: 1.4;
  letter-spacing: 0.02em;
}
.host {
  color: var(--ink);
}
.source {
  text-transform: uppercase;
  letter-spacing: 0.06em;
}
</style>
