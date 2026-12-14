<script setup lang="ts">
import { mailto, profile } from '~/data/profile'

const nav = [
  { label: 'Work', to: '/#work', match: (path: string) => path.startsWith('/work') },
  { label: 'Services', to: '/#services', match: () => false },
  { label: 'Experience', to: '/#experience', match: () => false },
  { label: 'Résumé', to: '/resume', match: (path: string) => path.startsWith('/resume') },
]

const open = ref(false)
const route = useRoute()
watch(() => route.fullPath, () => (open.value = false))

/** The pill sits under the hovered link, or under the current section when nothing is hovered. */
const hovered = ref<string | null>(null)
const current = computed(() => nav.find(item => item.match(route.path))?.to ?? null)
const pill = computed(() => hovered.value ?? current.value)

const toggle = useTemplateRef<HTMLButtonElement>('toggle')

function onKeydown(event: KeyboardEvent) {
  if (event.key !== 'Escape' || !open.value) return
  open.value = false
  toggle.value?.focus()
}

// The open menu covers the page, so close it once focus moves to something outside the header.
function onFocusout(event: FocusEvent) {
  const next = event.relatedTarget as Node | null
  if (open.value && next && !(event.currentTarget as HTMLElement).contains(next)) open.value = false
}
</script>

<template>
  <header
    class="no-print on-cobalt relative z-30"
    @keydown="onKeydown"
    @focusout="onFocusout"
  >
    <div class="wrap flex items-center justify-between gap-x-6 py-4 lg:gap-x-10 lg:py-5">
      <NuxtLink
        to="/"
        class="group flex shrink-0 items-center gap-3 no-underline"
      >
        <span
          aria-hidden="true"
          class="grid size-10 place-items-center rounded-full bg-cream font-display text-[0.95rem] font-bold tracking-[-0.02em] text-cobalt transition-transform duration-300 group-hover:-rotate-12"
        >BA</span>
        <span class="visually-hidden">{{ profile.name }}, home</span>
        <span
          lang="am"
          aria-hidden="true"
          class="font-ethiopic text-[1.05rem] leading-none"
        >{{ profile.nameGeez }}</span>
      </NuxtLink>

      <button
        ref="toggle"
        type="button"
        class="-mr-2 min-h-11 rounded-full px-4 text-[0.95rem] font-medium lg:hidden"
        aria-controls="site-nav"
        :aria-expanded="open"
        @click="open = !open"
      >
        {{ open ? 'Close' : 'Menu' }}
      </button>

      <nav
        id="site-nav"
        aria-label="Main"
        class="max-lg:absolute max-lg:inset-x-0 max-lg:top-full max-lg:z-40 max-lg:border-t max-lg:border-white/15 max-lg:bg-cobalt max-lg:shadow-[0_18px_30px_rgb(8_16_80/0.35)] lg:flex lg:flex-1 lg:items-center lg:justify-between lg:gap-8"
        :class="{ 'max-lg:hidden': !open }"
      >
        <LayoutGroup>
          <ul
            class="wrap flex flex-col py-2 text-[1.0625rem] lg:mx-auto lg:w-auto lg:flex-row lg:gap-1 lg:p-0 lg:text-[1rem]"
            @mouseleave="hovered = null"
          >
            <li
              v-for="item in nav"
              :key="item.to"
              class="relative"
            >
              <Motion
                v-if="pill === item.to"
                layout-id="nav-pill"
                aria-hidden="true"
                class="absolute inset-0 hidden rounded-full bg-white/14 lg:block"
                :transition="{ type: 'spring', stiffness: 420, damping: 34 }"
              />
              <NuxtLink
                :to="item.to"
                class="relative block py-2.5 no-underline lg:px-4 lg:py-2"
                :aria-current="current === item.to ? 'page' : undefined"
                @mouseenter="hovered = item.to"
                @focus="hovered = item.to"
                @blur="hovered = null"
              >{{ item.label }}</NuxtLink>
            </li>
          </ul>
        </LayoutGroup>
        <div class="wrap flex items-center gap-5 pb-4 lg:mx-0 lg:w-auto lg:p-0">
          <p class="hidden text-[0.95rem] xl:block">
            <span
              class="mr-2 inline-block size-2.5 -translate-y-px rounded-full bg-mint align-middle shadow-[0_0_0_4px_rgb(61_220_151/0.25)]"
              aria-hidden="true"
            />{{ profile.availability }}
          </p>
          <a
            :href="mailto"
            class="inline-flex min-h-11 items-center rounded-full bg-cream px-5 text-[0.95rem] font-semibold text-navy no-underline transition-transform duration-200 hover:-translate-y-0.5 hover:-rotate-2"
          >Email me</a>
        </div>
      </nav>
    </div>
  </header>
</template>
