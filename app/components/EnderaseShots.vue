<script setup lang="ts">
/**
 * Screens from Enderase's development build, captured locally with staged demo data
 * (fictional names). Each opens full size in a dialog, with previous and next.
 * The home page shows three phones; the case study adds a fourth and the web app.
 */
const props = defineProps<{ compact?: boolean }>()

interface Shot { src: string, large: string, width: number, height: number, alt: string, kind: 'phone' | 'web' }

const all: Shot[] = [
  { src: '/img/enderase/m1-provider-profile-en.webp', large: '/img/enderase/m1-provider-profile-en-lg.webp', width: 600, height: 1305, kind: 'phone', alt: 'Mobile app: a carpenter profile with rating, hourly rate, the 20% deposit explained, next open slots and a Book Now button.' },
  { src: '/img/enderase/m2-booking-detail-en.webp', large: '/img/enderase/m2-booking-detail-en-lg.webp', width: 600, height: 1305, kind: 'phone', alt: 'Mobile app: a confirmed booking with its progress from requested through deposit to completed, and the payment summary.' },
  { src: '/img/enderase/m5-task-bids-en.webp', large: '/img/enderase/m5-task-bids-en-lg.webp', width: 600, height: 1305, kind: 'phone', alt: 'Mobile app: a posted plumbing task with its budget and three bids, sorted by lowest price.' },
  { src: '/img/enderase/m4-explore-am.webp', large: '/img/enderase/m4-explore-am-lg.webp', width: 600, height: 1305, kind: 'phone', alt: 'Mobile app in Amharic: browsing providers with ratings and rates in birr.' },
  { src: '/img/enderase/w2-provider-profile-desktop.webp', large: '/img/enderase/w2-provider-profile-desktop-lg.webp', width: 1440, height: 900, kind: 'web', alt: 'Web app on a desktop: a provider profile with rating, rate and availability, and a form to request a booking.' },
]

// The home page skips the task screen to keep three phones side by side.
const shots = computed(() => props.compact ? all.filter(shot => shot.kind === 'phone' && !shot.src.includes('task-bids')) : all)
const phones = computed(() => shots.value.filter(shot => shot.kind === 'phone'))
const web = computed(() => shots.value.find(shot => shot.kind === 'web'))

const dialog = useTemplateRef<HTMLDialogElement>('dialog')
const closeButton = useTemplateRef<HTMLButtonElement>('closeButton')
const current = ref(0)
// The frame renders only while open, so the large images aren't fetched with the page.
const isOpen = ref(false)
let opener: HTMLElement | null = null
const shown = computed(() => isOpen.value ? shots.value[current.value] : undefined)

async function open(shot: Shot, event: Event) {
  opener = event.currentTarget as HTMLElement
  current.value = shots.value.indexOf(shot)
  isOpen.value = true
  // Render the frame first, so focus can land on Close rather than the dialog itself.
  await nextTick()
  dialog.value?.showModal()
  closeButton.value?.focus()
  // A modal dialog makes the page inert but doesn't stop it scrolling underneath.
  document.documentElement.style.overflow = 'hidden'
}

function step(by: number) {
  const count = shots.value.length
  current.value = (current.value + by + count) % count
}

function onKeydown(event: KeyboardEvent) {
  if (event.key === 'ArrowRight') step(1)
  else if (event.key === 'ArrowLeft') step(-1)
}

function onClose() {
  isOpen.value = false
  document.documentElement.style.overflow = ''
  opener?.focus()
}

// A click on the backdrop (the dialog element itself, outside the frame) closes it.
function onDialogClick(event: MouseEvent) {
  if (event.target === dialog.value) dialog.value?.close()
}

/*
 * Each screen is a taped print. On wide screens the prints lean by small, alternating angles
 * and straighten and lift on hover; on narrower screens and for reduced motion they stay put.
 */
const tilts = [-1.1, 0.8, -0.6, 1]
const tiltOf = (index: number) => tilts[index % tilts.length] ?? 0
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
const hoverFor = (tilt: number) => leaning.value && !reduced.value ? { rotate: -tilt, y: -6 } : undefined
const spring = { type: 'spring', stiffness: 260, damping: 24 } as const
</script>

<template>
  <figure
    class="shots"
    :class="{ compact }"
  >
    <div
      class="phones"
      :class="{ quad: phones.length === 4 }"
      :style="{ '--count': phones.length }"
    >
      <Motion
        v-for="(shot, i) in phones"
        :key="shot.src"
        as="button"
        type="button"
        class="shot phone"
        :style="{ '--tilt': `${tiltOf(i)}deg` }"
        :aria-label="`Enlarge: ${shot.alt}`"
        :while-hover="hoverFor(tiltOf(i))"
        :transition="spring"
        @click="open(shot, $event)"
      >
        <span
          class="tape"
          aria-hidden="true"
        />
        <img
          :src="shot.src"
          :alt="shot.alt"
          :width="shot.width"
          :height="shot.height"
          loading="lazy"
          decoding="async"
        >
      </Motion>
    </div>
    <Motion
      v-if="web"
      as="button"
      type="button"
      class="shot web"
      :style="{ '--tilt': '-0.5deg' }"
      :aria-label="`Enlarge: ${web.alt}`"
      :while-hover="hoverFor(-0.5)"
      :transition="spring"
      @click="open(web, $event)"
    >
      <span
        class="tape"
        aria-hidden="true"
      />
      <img
        :src="web.src"
        :alt="web.alt"
        :width="web.width"
        :height="web.height"
        loading="lazy"
        decoding="async"
      >
    </Motion>
    <figcaption>
      Development build with staged demo data and fictional names: a provider profile, a confirmed booking{{ compact ? '' : ', a task with bids' }} and the Amharic interface{{ compact ? '' : ', then the web app' }}. Select a screen to see it full size. Payments run in a payment sandbox, and the app is not in the stores yet.
    </figcaption>

    <dialog
      ref="dialog"
      class="viewer"
      aria-label="Enderase screens, full size"
      @keydown="onKeydown"
      @close="onClose"
      @click="onDialogClick"
    >
      <div
        v-if="shown"
        class="viewer-frame"
      >
        <div class="viewer-bar">
          <p
            class="viewer-count data"
            aria-live="polite"
          >
            {{ current + 1 }} / {{ shots.length }}<span class="visually-hidden">: {{ shown.alt }}</span>
          </p>
          <div class="viewer-tools">
            <button
              type="button"
              aria-label="Previous screen"
              @click="step(-1)"
            >
              ←
            </button>
            <button
              type="button"
              aria-label="Next screen"
              @click="step(1)"
            >
              →
            </button>
            <button
              ref="closeButton"
              type="button"
              @click="dialog?.close()"
            >
              Close
            </button>
          </div>
        </div>
        <img
          :key="shown.large"
          :src="shown.large"
          :alt="shown.alt"
          :class="shown.kind"
        >
        <p
          class="viewer-caption"
          aria-hidden="true"
        >
          {{ shown.alt }}
        </p>
      </div>
    </dialog>
  </figure>
</template>

<style scoped>
.shots {
  margin-block: 2.75rem;
  max-width: 44rem;
}
.shots.compact {
  margin-block: 0;
  max-width: none;
}
.phones {
  display: grid;
  grid-template-columns: repeat(var(--count, 3), minmax(0, 1fr));
  gap: 0.75rem;
  /* Room above the prints for their tape. */
  padding-top: 0.7rem;
}
@media (min-width: 40rem) {
  .phones {
    gap: 1.25rem;
  }
}
@media (width < 30rem) {
  .phones.quad {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    row-gap: 1.5rem;
  }
}
.shot {
  position: relative;
  display: block;
  width: 100%;
  padding: 0.35rem;
  border: 0;
  border-radius: 3px;
  background: #fffdf8;
  box-shadow:
    0 1px 2px rgb(20 26 60 / 0.12),
    0 16px 30px -14px rgb(20 26 60 / 0.38);
  cursor: zoom-in;
  transition: box-shadow 220ms ease;
}
@media (min-width: 64rem) {
  .shot {
    rotate: var(--tilt, 0deg);
  }
}
@media (hover: hover) {
  .shot:hover {
    box-shadow:
      0 2px 4px rgb(20 26 60 / 0.12),
      0 26px 44px -16px rgb(20 26 60 / 0.45);
  }
}
@media (prefers-color-scheme: dark) {
  .shot {
    box-shadow:
      0 1px 2px rgb(0 0 0 / 0.4),
      0 18px 34px -14px rgb(0 0 0 / 0.7);
  }
}
.tape {
  top: -0.65rem;
  left: 50%;
  z-index: 1;
  width: 3.25rem;
  height: 1.1rem;
  margin-left: -1.625rem;
  rotate: -3deg;
}
.phone {
  border-radius: 1.1rem;
}
.phone img {
  border-radius: 0.8rem;
}
.web {
  margin-top: 1.75rem;
  padding: 0.5rem;
}
.web .tape {
  width: 5.5rem;
  height: 1.35rem;
  margin-left: -2.75rem;
  top: -0.85rem;
  rotate: 2deg;
}
.shot img {
  display: block;
  width: 100%;
  height: auto;
}
figcaption {
  margin-top: 0.9rem;
  font-family: var(--font-sans);
  font-size: 0.9375rem;
  line-height: 1.5;
  color: var(--muted);
  text-wrap: pretty;
}
.viewer {
  /* The global reset zeroes margins, which would pin the dialog to the top left. */
  margin: auto;
  max-width: min(96vw, 80rem);
  max-height: 96dvh;
  padding: 0;
  border: 0;
  border-radius: 0.75rem;
  background: var(--paper);
  color: var(--ink);
  font-family: var(--font-sans);
}
.viewer::backdrop {
  background: rgb(13 18 48 / 0.82);
}
.viewer-frame {
  display: grid;
  gap: 0;
}
.viewer img {
  display: block;
  margin-inline: auto;
  max-width: 100%;
  /* The controls sit above the image on one short row, so the image can take the rest. */
  max-height: calc(96dvh - 3.75rem);
  width: auto;
  height: auto;
  object-fit: contain;
}
.viewer-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 0.5rem 0.75rem;
  border-bottom: 1px solid var(--hair);
}
.viewer-count {
  margin: 0;
  font-size: 0.875rem;
  color: var(--muted);
}
.viewer-caption {
  /* Wraps to the image's width instead of widening the dialog. */
  box-sizing: border-box;
  width: 0;
  min-width: 100%;
  margin: 0;
  padding: 0.6rem 0.75rem 0.75rem;
  font-size: 0.875rem;
  line-height: 1.45;
  color: var(--muted);
}
.viewer-tools {
  display: flex;
  gap: 0.5rem;
}
.viewer-tools button {
  min-width: 2.75rem;
  min-height: 2.5rem;
  padding: 0 0.9rem;
  border: 1.5px solid var(--ink);
  border-radius: 999px;
  background: transparent;
  color: inherit;
  font: inherit;
  font-weight: 600;
  cursor: pointer;
}
.viewer-tools button:hover {
  background: var(--paper-2);
}
</style>
