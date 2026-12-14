<script setup lang="ts">
import { about, contactModes } from '~/data/home'
import { mailto, mailtoWith, profile } from '~/data/profile'

type Mode = (typeof contactModes)[number]['id']
const mode = ref<Mode>('project')
const current = computed(() => contactModes.find(item => item.id === mode.value) ?? contactModes[0])
const other = computed(() => contactModes.find(item => item.id !== mode.value) ?? contactModes[1])
</script>

<template>
  <div class="wrap pt-24 pb-20 lg:pt-32 lg:pb-28">
    <section
      id="about"
      class="grid items-center gap-x-16 gap-y-12 md:grid-cols-[minmax(0,18rem)_minmax(0,1fr)] lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)]"
      aria-labelledby="about-title"
    >
      <Motion
        class="polaroid mx-auto w-[min(17rem,72vw)] md:w-full"
        :style="{ rotate: -4 }"
        :while-hover="{ rotate: 0, scale: 1.03 }"
        :transition="{ type: 'spring', stiffness: 260, damping: 18 }"
      >
        <span
          class="tape tape-top"
          aria-hidden="true"
        />
        <img
          src="/img/profile-480.webp"
          srcset="/img/profile-480.webp 480w, /img/profile-720.webp 720w"
          sizes="(width >= 64rem) 22rem, (width >= 48rem) 18rem, 72vw"
          width="480"
          height="480"
          alt="Portrait of Bereket Abera"
          loading="lazy"
          decoding="async"
        >
        <span
          class="hand"
          aria-hidden="true"
        >Hi, I'm Bereket</span>
      </Motion>
      <div>
        <h2
          id="about-title"
          class="display text-[clamp(2.5rem,1.6rem+2.8vw,4rem)]"
        >
          About
        </h2>
        <p class="mt-5 max-w-[40rem] text-[clamp(1.15rem,1rem+0.4vw,1.35rem)] leading-[1.6]">
          {{ about }}
        </p>
        <p class="mt-6 flex flex-wrap gap-x-6 gap-y-2 font-semibold">
          <ExtLink :href="profile.links.github">GitHub</ExtLink>
          <ExtLink
            v-if="profile.links.linkedin"
            :href="profile.links.linkedin"
          >LinkedIn</ExtLink>
          <NuxtLink to="/lab">Lab and earlier work</NuxtLink>
        </p>
      </div>
    </section>

    <section
      id="contact"
      class="relative mt-24 lg:mt-32"
      aria-labelledby="contact-title"
    >
      <span
        class="tape tape-l"
        aria-hidden="true"
      />
      <span
        class="tape tape-r"
        aria-hidden="true"
      />
      <div class="panel card-cream">
        <div class="grid gap-x-10 gap-y-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-start">
          <div>
            <h2
              id="contact-title"
              class="display text-[clamp(2.2rem,1.4rem+2.6vw,3.6rem)] text-navy"
            >
              Have a project or a role in mind?
            </h2>

            <LayoutGroup>
              <div
                class="switch mt-7"
                role="group"
                aria-label="What you have in mind"
              >
                <button
                  v-for="item in contactModes"
                  :key="item.id"
                  type="button"
                  class="switch-option"
                  :aria-pressed="mode === item.id"
                  @click="mode = item.id"
                >
                  <Motion
                    v-if="mode === item.id"
                    layout-id="contact-switch"
                    class="switch-bg"
                    aria-hidden="true"
                    :transition="{ type: 'spring', stiffness: 420, damping: 34 }"
                  />
                  <span class="relative">{{ item.label }}</span>
                </button>
              </div>
            </LayoutGroup>

            <div
              class="mt-6 min-h-[8.5rem]"
              aria-live="polite"
            >
              <AnimatePresence
                mode="wait"
                :initial="false"
              >
                <Motion
                  :key="current.id"
                  :initial="{ opacity: 0, y: 12 }"
                  :animate="{ opacity: 1, y: 0 }"
                  :exit="{ opacity: 0, y: -12 }"
                  :transition="{ duration: 0.22 }"
                >
                  <p class="max-w-[34rem] text-[1.2rem] leading-[1.55]">
                    {{ current.text }}
                  </p>
                  <p class="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
                    <a
                      :href="mailtoWith(current.subject)"
                      class="cta"
                    >{{ current.cta }}</a>
                    <a
                      :href="mailtoWith(other.subject)"
                      class="font-semibold text-cobalt"
                    >or {{ other.cta.charAt(0).toLowerCase() + other.cta.slice(1) }}</a>
                  </p>
                </Motion>
              </AnimatePresence>
            </div>

            <p class="mt-4 text-[1.0625rem]">
              Or write to
              <a
                :href="mailto"
                class="font-semibold"
              >{{ profile.email }}</a>
            </p>
          </div>

          <div class="flex flex-col items-start gap-5 lg:items-end">
            <Motion
              class="note"
              aria-hidden="true"
              :style="{ rotate: 4 }"
              :while-hover="{ rotate: -2, scale: 1.05 }"
              :transition="{ type: 'spring', stiffness: 300, damping: 14 }"
            >
              {{ profile.availability }}
            </Motion>
            <p class="text-[1rem] text-navy-muted">
              <LocalTime :time-zone="profile.timeZone" /> in Addis Ababa
            </p>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.polaroid {
  position: relative;
  padding: 0.75rem 0.75rem 0;
  background: var(--cream);
  box-shadow: 0 22px 46px rgb(8 16 80 / 0.42);
}
.polaroid img {
  display: block;
  width: 100%;
  height: auto;
  filter: grayscale(1) contrast(1.05);
}
.hand {
  display: block;
  padding: 0.7rem 0 0.9rem;
  color: var(--cobalt);
  font-family: var(--font-hand);
  font-weight: 600;
  font-size: 1.6rem;
  text-align: center;
}
.tape-top {
  top: -0.9rem;
  left: 50%;
  translate: -50% 0;
  rotate: 4deg;
}
.panel {
  padding: clamp(1.75rem, 1rem + 3vw, 3.5rem);
  border-radius: 0.35rem;
  box-shadow: 0 22px 50px rgb(8 16 80 / 0.38);
}
.tape-l {
  top: -0.8rem;
  left: -1.4rem;
  z-index: 1;
  width: 8rem;
  rotate: -30deg;
}
.tape-r {
  top: -0.8rem;
  right: -1.4rem;
  z-index: 1;
  width: 8rem;
  rotate: 30deg;
}
.switch {
  display: inline-flex;
  padding: 0.3rem;
  border-radius: 999px;
  background: var(--cream-2);
  box-shadow: inset 0 0 0 1.5px rgb(20 26 60 / 0.15);
}
.switch-option {
  position: relative;
  min-height: 2.75rem;
  padding: 0.5rem 1.4rem;
  border-radius: 999px;
  font-weight: 650;
  color: var(--navy);
}
.switch-option[aria-pressed="true"] {
  color: var(--cream);
}
.switch-bg {
  position: absolute;
  inset: 0;
  border-radius: 999px;
  background: var(--cobalt);
}
.cta {
  display: inline-flex;
  align-items: center;
  min-height: 3.25rem;
  padding: 0 1.6rem;
  border-radius: 999px;
  background: var(--cobalt);
  color: var(--cream);
  font-weight: 650;
  text-decoration: none;
  box-shadow: 0 4px 0 var(--navy);
  transition: translate 160ms ease, rotate 160ms ease;
}
.cta:hover {
  translate: 0 -2px;
  rotate: -1.5deg;
}
.note {
  padding: 1.1rem 1.4rem;
  max-width: 15rem;
  background: var(--sun);
  color: var(--navy);
  font-family: var(--font-display);
  font-weight: 700;
  font-size: 1.35rem;
  line-height: 1.15;
  box-shadow: 0 10px 22px rgb(8 16 80 / 0.25);
}
</style>
