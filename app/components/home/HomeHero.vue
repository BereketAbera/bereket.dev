<script setup lang="ts">
import { hero } from '~/data/home'
import { mailtoWith, profile } from '~/data/profile'
import { findWork } from '~/data/work'
import { formatClock } from '~/utils/time'

const rillmark = shotSources(findWork('rillmark').shots[0]!)
const frameflowWork = findWork('frameflow')
const frameflowShot = frameflowWork.cover ?? frameflowWork.shots[0]!
const frameflow = shotSources(frameflowShot)

/** The headline with the underlined words split out, so the underline can be drawn. */
const [before = '', after = ''] = hero.headline.split(hero.underline)

/** "14:32": filled in on the client, since a prerendered page would freeze the build time. */
const clock = ref<string | null>(null)
let timer: ReturnType<typeof setInterval> | undefined
onMounted(() => {
  const tick = () => (clock.value = formatClock(profile.timeZone, new Date()))
  tick()
  timer = setInterval(tick, 15_000)
})
onBeforeUnmount(() => clearInterval(timer))

/*
 * The collage leans towards the pointer, each piece by its own depth, and on a mouse or
 * trackpad its prints can be picked up and dropped back. Neither runs for reduced motion
 * or on touch screens, where dragging would fight scrolling.
 */
const reduced = useReducedMotion()
const fine = ref(false)
const px = useMotionValue(0)
const py = useMotionValue(0)
const sx = useSpring(px, { stiffness: 110, damping: 18 })
const sy = useSpring(py, { stiffness: 110, damping: 18 })
const depth = (d: number) => ({ x: useTransform(sx, v => v * d), y: useTransform(sy, v => v * d) })
const far = depth(0.6)
const mid = depth(1)
const near = depth(1.6)

onMounted(() => {
  fine.value = window.matchMedia('(pointer: fine)').matches
})

const canMove = computed(() => fine.value && !reduced.value)

function onPointerMove(event: PointerEvent) {
  if (!canMove.value) return
  const box = (event.currentTarget as HTMLElement).getBoundingClientRect()
  px.set(((event.clientX - box.left) / box.width - 0.5) * 22)
  py.set(((event.clientY - box.top) / box.height - 0.5) * 16)
}
function onPointerLeave() {
  px.set(0)
  py.set(0)
}

const spring = { type: 'spring', stiffness: 260, damping: 18 } as const
</script>

<template>
  <section
    class="hero relative overflow-x-clip"
    aria-labelledby="intro"
    @pointermove="onPointerMove"
    @pointerleave="onPointerLeave"
  >
    <div class="wrap pt-6 pb-16 lg:pt-10 lg:pb-24">
      <h1
        id="intro"
        class="name display"
        :aria-label="profile.name"
      >
        <span
          v-for="(word, w) in profile.name.split(' ')"
          :key="word"
          class="word"
          aria-hidden="true"
        >
          <Motion
            v-for="(letter, i) in word.split('')"
            :key="i"
            as="span"
            class="letter"
            :style="{ '--i': w * 8 + i }"
            :while-hover="{ y: '-0.08em', rotate: (i % 2 ? 4 : -4) }"
            :transition="spring"
          >{{ letter }}</Motion>
        </span>
      </h1>

      <div class="mt-8 grid gap-x-12 gap-y-14 lg:mt-6 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:items-start">
        <div class="relative z-10 lg:pt-6">
          <p class="eyebrow">
            {{ hero.eyebrow }}
          </p>
          <p class="headline display mt-6">
            {{ before }}<span class="underline-sun">{{ hero.underline }}</span>{{ after }}
          </p>
          <p class="mt-7 max-w-[36rem] text-[1.125rem] leading-[1.6] text-on-cobalt-muted sm:text-[1.25rem]">
            {{ hero.subline }}
          </p>

          <p class="where mt-7">
            <span
              class="dot"
              aria-hidden="true"
            />
            Remote from Addis Ababa · {{ profile.utcOffset }}
            <template v-if="clock">
              · <time
                class="tabular-nums"
                :datetime="clock"
              >{{ clock }}</time> now
            </template>
          </p>

          <div class="mt-8 flex flex-wrap items-center gap-x-4 gap-y-4">
            <a
              :href="mailtoWith('A project')"
              class="btn btn-cream"
            >Email me about a project</a>
            <a
              :href="mailtoWith('A full-time role')"
              class="btn btn-line"
            >Email me about a role</a>
            <NuxtLink
              to="/resume"
              class="ml-1 inline-flex min-h-11 items-center font-semibold underline decoration-2 underline-offset-[0.3em]"
            >Résumé<span
              aria-hidden="true"
              class="ml-1.5"
            >→</span></NuxtLink>
          </div>

          <p class="mt-8 text-[0.95rem] text-on-cobalt-muted">
            Recently shipped, {{ hero.recently.when }}:
            <NuxtLink
              :to="hero.recently.to"
              class="font-semibold text-cream"
            >{{ hero.recently.what }}</NuxtLink>
          </p>
        </div>

        <!-- The collage repeats what the sections below show, so it is decoration for assistive technology. -->
        <div
          class="collage"
          aria-hidden="true"
        >
          <Motion
            class="piece piece-rillmark"
            :style="far"
          >
            <Motion
              class="print drop"
              style="--d: 0.15s"
              :style="{ rotate: 2.2 }"
              :drag="canMove"
              :drag-snap-to-origin="true"
              :drag-elastic="0.5"
              :while-hover="canMove ? { rotate: 0, scale: 1.02 } : undefined"
              :while-drag="{ scale: 1.05, rotate: -1, zIndex: 30 }"
              :transition="spring"
            >
              <span class="tape tape-a" />
              <span class="tape tape-b" />
              <img
                :src="rillmark.src"
                :srcset="rillmark.srcset"
                sizes="(width >= 64rem) 36vw, 80vw"
                width="1600"
                height="1000"
                alt=""
                decoding="async"
                draggable="false"
              >
            </Motion>
          </Motion>

          <Motion
            class="piece piece-frameflow"
            :style="mid"
          >
            <Motion
              class="print drop"
              style="--d: 0.3s"
              :style="{ rotate: -1.4 }"
              :drag="canMove"
              :drag-snap-to-origin="true"
              :drag-elastic="0.5"
              :while-hover="canMove ? { rotate: 0, scale: 1.02 } : undefined"
              :while-drag="{ scale: 1.05, rotate: 1, zIndex: 30 }"
              :transition="spring"
            >
              <span class="pin" />
              <img
                :src="frameflow.src"
                :srcset="frameflow.srcset"
                sizes="(width >= 64rem) 32vw, 72vw"
                :width="frameflowShot.width"
                :height="frameflowShot.height"
                alt=""
                decoding="async"
                draggable="false"
              >
            </Motion>
          </Motion>

          <Motion
            class="piece piece-portrait"
            :style="near"
          >
            <Motion
              class="polaroid drop"
              style="--d: 0.45s"
              :style="{ rotate: -5 }"
              :drag="canMove"
              :drag-snap-to-origin="true"
              :drag-elastic="0.5"
              :while-hover="canMove ? { rotate: -1.5, scale: 1.03 } : undefined"
              :while-drag="{ scale: 1.06, rotate: 0, zIndex: 30 }"
              :transition="spring"
            >
              <span class="tape tape-c" />
              <img
                src="/img/profile-480.webp"
                srcset="/img/profile-480.webp 480w, /img/profile-720.webp 720w"
                sizes="(width >= 64rem) 15rem, 40vw"
                width="480"
                height="480"
                alt=""
                decoding="async"
                draggable="false"
              >
              <span class="hand caption">Addis Ababa, UTC+3</span>
            </Motion>
          </Motion>

          <p class="note hand pop">
            {{ hero.note }}
            <svg
              viewBox="0 0 90 60"
              class="arrow"
            ><path
              d="M4 8 C 40 2, 70 14, 80 48"
              fill="none"
              stroke="currentColor"
              stroke-width="3"
              stroke-linecap="round"
            /><path
              d="M70 42 L80 50 L84 38"
              fill="none"
              stroke="currentColor"
              stroke-width="3"
              stroke-linecap="round"
              stroke-linejoin="round"
            /></svg>
          </p>

          <Motion
            class="sticker sticker-npm pop"
            style="--d: 0.75s"
            :style="{ rotate: -12 }"
            :while-hover="{ rotate: 6, scale: 1.1 }"
            :transition="spring"
          >
            On npm
          </Motion>
          <Motion
            class="pill-sticker pop"
            style="--d: 0.9s"
            :style="{ rotate: -4 }"
            :while-hover="{ rotate: 2, scale: 1.06 }"
            :transition="spring"
          >
            <span class="mr-2 inline-block size-2.5 rounded-full bg-navy" />Running on my server
          </Motion>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.name {
  display: flex;
  flex-wrap: wrap;
  column-gap: 0.24em;
  font-size: clamp(3.25rem, 1rem + 10.4vw, 11rem);
  font-weight: 800;
  line-height: 0.95;
  letter-spacing: -0.035em;
  color: var(--cream);
  text-shadow: 0.035em 0.035em 0 var(--tomato);
}
.word {
  display: inline-flex;
  white-space: nowrap;
}
.letter {
  display: inline-block;
  cursor: default;
}

.eyebrow {
  display: inline-block;
  padding: 0.45rem 1rem 0.5rem;
  background: var(--sun);
  color: var(--navy);
  font-weight: 650;
  font-size: 1.05rem;
  line-height: 1.2;
  rotate: -3deg;
  box-shadow: 0 6px 14px rgb(8 16 80 / 0.3);
}

.headline {
  max-width: 15ch;
  font-size: clamp(2.35rem, 1.1rem + 3.7vw, 4.2rem);
  line-height: 1.04;
  font-weight: 750;
  color: var(--cream);
}
.underline-sun {
  background: linear-gradient(var(--sun), var(--sun)) left 92% / 100% 0.12em no-repeat;
  padding-bottom: 0.04em;
}

.where {
  display: inline-flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.35rem;
  min-height: 2.75rem;
  padding: 0.4rem 1.1rem;
  border: 1.5px solid rgb(247 242 232 / 0.55);
  border-radius: 1.5rem;
  font-size: 1rem;
}
@media (width < 30rem) {
  .where {
    font-size: 0.92rem;
    padding-inline: 0.9rem;
  }
}
.dot {
  width: 0.6rem;
  height: 0.6rem;
  margin-right: 0.35rem;
  border-radius: 999px;
  background: var(--mint);
  box-shadow: 0 0 0 4px rgb(61 220 151 / 0.25);
}

.btn {
  display: inline-flex;
  align-items: center;
  min-height: 3.25rem;
  padding: 0 1.6rem;
  border-radius: 999px;
  font-weight: 600;
  font-size: 1.0625rem;
  text-decoration: none;
  transition: translate 160ms ease, rotate 160ms ease, box-shadow 160ms ease;
}
.btn:hover {
  translate: 0 -2px;
  rotate: -1.5deg;
}
.btn-cream {
  background: var(--cream);
  color: var(--navy);
  box-shadow: 0 4px 0 var(--tomato);
}
.btn-cream:hover {
  box-shadow: 0 6px 0 var(--tomato);
}
.btn-line {
  border: 2px solid var(--cream);
  color: var(--cream);
}

/* The collage: pieces placed in percentages so the whole cluster scales with its column. */
.collage {
  position: relative;
  width: 100%;
  max-width: 40rem;
  margin-inline: auto;
  aspect-ratio: 64 / 66;
}
.piece {
  position: absolute;
}
.piece-rillmark {
  left: 18%;
  top: 2%;
  width: 80%;
  z-index: 1;
}
.piece-frameflow {
  left: 0;
  top: 50%;
  width: 70%;
  z-index: 2;
}
.piece-portrait {
  left: 60%;
  top: 34%;
  width: 38%;
  z-index: 3;
}
.print {
  position: relative;
  padding: 0.45rem;
  background: #fff;
  box-shadow: 0 18px 40px rgb(8 16 80 / 0.38), 0 2px 6px rgb(8 16 80 / 0.25);
  cursor: grab;
}
.print img,
.polaroid img {
  display: block;
  width: 100%;
  height: auto;
  pointer-events: none;
  user-select: none;
}
.polaroid {
  position: relative;
  padding: 0.6rem 0.6rem 0;
  background: var(--cream);
  box-shadow: 0 20px 44px rgb(8 16 80 / 0.42), 0 2px 6px rgb(8 16 80 / 0.25);
  cursor: grab;
}
.polaroid img {
  filter: grayscale(1) contrast(1.05);
}
.caption {
  display: block;
  padding: 0.55rem 0 0.65rem;
  color: var(--cobalt);
  font-size: clamp(1rem, 0.6rem + 1vw, 1.45rem);
  text-align: center;
}
.hand {
  font-family: var(--font-hand);
  font-weight: 600;
}
.tape-a {
  top: -0.8rem;
  left: 38%;
  rotate: -4deg;
}
.tape-b {
  top: -0.5rem;
  right: -1.6rem;
  rotate: 38deg;
}
.tape-c {
  top: -0.9rem;
  left: 50%;
  translate: -50% 0;
  rotate: 3deg;
}
.pin {
  position: absolute;
  top: -0.55rem;
  left: 46%;
  z-index: 2;
  width: 1.2rem;
  height: 1.2rem;
  border-radius: 999px;
  background: radial-gradient(circle at 35% 35%, #ff9a85, var(--tomato) 55%, #a8301c);
  box-shadow: 0 3px 5px rgb(0 0 0 / 0.35);
}

.note {
  position: absolute;
  left: -17%;
  top: 4%;
  z-index: 4;
  color: var(--sun);
  font-size: clamp(1.4rem, 0.9rem + 1.3vw, 2.1rem);
  line-height: 1;
  rotate: -6deg;
  white-space: nowrap;
}
.arrow {
  display: block;
  width: 4.5rem;
  margin: 0.2rem 0 0 55%;
}

.sticker-npm {
  position: absolute;
  right: -3%;
  top: -3%;
  z-index: 5;
  width: clamp(4.75rem, 3rem + 4vw, 7rem);
  aspect-ratio: 1;
  background: var(--tomato-ink);
  color: #fff;
  font-size: clamp(1rem, 0.7rem + 0.8vw, 1.45rem);
  cursor: default;
}
.pill-sticker {
  position: absolute;
  left: 4%;
  bottom: -2%;
  z-index: 5;
  display: inline-flex;
  align-items: center;
  padding: 0.6rem 1.1rem;
  border-radius: 999px;
  background: var(--sun);
  color: var(--navy);
  font-family: var(--font-display);
  font-weight: 700;
  font-size: clamp(0.85rem, 0.7rem + 0.45vw, 1.15rem);
  white-space: nowrap;
  box-shadow: 0 6px 14px rgb(8 16 80 / 0.3);
  cursor: default;
}

@media (width < 40rem) {
  .note {
    display: none;
  }
  .sticker-npm {
    right: 0;
    top: -5%;
  }
}

/* First paint: the letters rise, the underline draws, the prints drop onto the board and the
   stickers pop. CSS, so it runs before the page has loaded. Off for reduced motion. */
@media (prefers-reduced-motion: no-preference) {
  .letter {
    animation: rise 700ms cubic-bezier(0.2, 0.9, 0.25, 1.15) both;
    animation-delay: calc(var(--i) * 35ms);
  }
  .underline-sun {
    animation: draw 700ms 500ms cubic-bezier(0.6, 0, 0.2, 1) both;
  }
  .drop {
    animation: drop 800ms cubic-bezier(0.2, 0.9, 0.3, 1.2) both;
    animation-delay: var(--d, 0s);
  }
  .pop {
    animation: pop 600ms cubic-bezier(0.3, 1.6, 0.5, 1) both;
    animation-delay: var(--d, 0.6s);
  }
}
@keyframes rise {
  from {
    translate: 0 0.35em;
  }
}
@keyframes draw {
  from {
    background-size: 0% 0.12em;
  }
}
@keyframes drop {
  from {
    translate: 0 -2.5rem;
    scale: 1.08;
    opacity: 0;
  }
}
@keyframes pop {
  from {
    scale: 0.3;
    opacity: 0;
  }
}
</style>
