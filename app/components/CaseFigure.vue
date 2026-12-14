<script setup lang="ts">
const props = defineProps<{ caption: string }>()

/* A diagram printed on paper: it leans half a degree on wide screens, alternating by caption. */
const tilt = computed(() => props.caption.length % 2 ? 0.5 : -0.5)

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
const hover = computed(() => leaning.value && !reduced.value ? { rotate: -tilt.value, y: -5 } : undefined)
</script>

<template>
  <figure
    class="case-figure"
    :style="{ '--tilt': `${tilt}deg` }"
  >
    <Motion
      class="mat"
      :while-hover="hover"
      :transition="{ type: 'spring', stiffness: 260, damping: 24 }"
    >
      <span
        class="tape"
        aria-hidden="true"
      />
      <slot />
    </Motion>
    <figcaption>
      {{ caption }}
    </figcaption>
  </figure>
</template>

<style scoped>
.case-figure {
  max-width: 44rem;
  margin-block: 2.75rem !important;
  padding-top: 0.7rem;
}
/* The print keeps its light paper in both colour schemes, so the diagram's own
   colours (which read --paper, --ink and --signal) are pinned to the light set here. */
.mat {
  --paper: #fffdf8;
  --paper-2: var(--cream-2);
  --ink: var(--navy);
  --muted: var(--navy-muted);
  --hair: #d8d0bf;
  --signal: var(--cobalt);
  position: relative;
  padding: 1.25rem 1rem;
  border-radius: 3px;
  background: var(--paper);
  color: var(--ink);
  font-family: var(--font-sans);
  box-shadow:
    0 1px 2px rgb(20 26 60 / 0.12),
    0 16px 30px -14px rgb(20 26 60 / 0.38);
  transition: box-shadow 220ms ease;
}
@media (min-width: 40rem) {
  .mat {
    padding: 1.75rem 1.5rem 1.5rem;
  }
}
@media (min-width: 64rem) {
  .mat {
    rotate: var(--tilt, 0deg);
  }
}
@media (hover: hover) {
  .mat:hover {
    box-shadow:
      0 2px 4px rgb(20 26 60 / 0.12),
      0 26px 44px -16px rgb(20 26 60 / 0.45);
  }
}
@media (prefers-color-scheme: dark) {
  .mat {
    box-shadow:
      0 1px 2px rgb(0 0 0 / 0.4),
      0 18px 34px -14px rgb(0 0 0 / 0.7);
  }
}
/* On phones the print bleeds to the screen edges so the diagram text stays legible. */
@media (width < 40rem) {
  .mat {
    /* same expression as .wrap's padding-inline in main.css; keep in sync */
    margin-inline: calc(-1 * clamp(1.25rem, 4vw, 3.5rem));
    border-radius: 0;
    padding-inline: 0.5rem;
  }
}
.tape {
  top: -0.85rem;
  left: 50%;
  z-index: 1;
  height: 1.35rem;
  margin-left: -2.75rem;
  rotate: 2deg;
}
.case-figure :deep(svg) {
  display: block;
  width: 100%;
  height: auto;
  max-width: 36rem;
  margin-inline: auto;
}
figcaption {
  margin-top: 0.85rem;
  font-family: var(--font-sans);
  font-size: 0.9375rem;
  line-height: 1.5;
  color: var(--muted);
  text-wrap: pretty;
}
</style>
