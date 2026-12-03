<script setup lang="ts">
import type { ReferenceBuild } from '~/data/types'
import { evidenceLabel } from '~/data/work'

const props = defineProps<{ item: ReferenceBuild }>()

const compact = computed(() => props.item.weight === 'compact')
const shot = computed(() => props.item.shots[0])
</script>

<template>
  <article
    class="build"
    :class="{ compact }"
    :aria-labelledby="`build-${item.slug}`"
  >
    <!-- The heading comes first for readers; the screenshot is placed above it on screen. -->
    <div class="head">
      <p class="label">
        {{ evidenceLabel[item.evidence] }}
      </p>
      <h3
        :id="`build-${item.slug}`"
        class="title"
      >
        {{ item.title }}
      </h3>
    </div>
    <ShotFigure
      v-if="shot"
      :shot="shot"
      :sizes="compact ? '(width >= 80rem) 19rem, (width >= 40rem) 36vw, 100vw' : '(width >= 80rem) 29rem, (width >= 64rem) 36vw, (width >= 40rem) 46vw, 100vw'"
      class="no-print visual"
    />
    <div class="body">
      <p class="kicker">
        {{ item.kicker }}
      </p>
      <p class="stack">
        <span class="visually-hidden">Stack: </span>{{ item.stack }}
      </p>
      <p class="actions">
        <ExtLink
          v-for="link in item.links"
          :key="link.href"
          :href="link.href"
          class="font-semibold"
        >{{ link.label }}<span class="visually-hidden">: {{ item.title }}</span></ExtLink>
      </p>
    </div>
  </article>
</template>

<style scoped>
.build {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  align-content: start;
}
.visual {
  order: -1;
  margin-bottom: 1.1rem;
}
.title {
  margin-top: 0.4rem;
  font-size: clamp(1.25rem, 1.15rem + 0.4vw, 1.4375rem);
  line-height: 1.2;
  font-weight: 560;
  letter-spacing: -0.01em;
}
.compact .title {
  font-size: 1.1875rem;
}
/* Compact: the screenshot sits beside the text, at two fifths of the width and then a third. */
@media (width >= 40rem) {
  .compact {
    grid-template-columns: minmax(0, 2fr) minmax(0, 3fr);
    grid-template-rows: auto 1fr;
    column-gap: 2rem;
  }
  .compact .visual {
    grid-area: 1 / 1 / span 2;
    margin-bottom: 0;
  }
  .compact .head {
    grid-area: 1 / 2;
  }
  .compact .body {
    grid-area: 2 / 2;
  }
}
@media (width >= 80rem) {
  .compact {
    grid-template-columns: minmax(0, 1fr) minmax(0, 2fr);
  }
}
.kicker {
  margin-top: 0.5rem;
  font-size: 0.9875rem;
  line-height: 1.55;
}
.stack {
  margin-top: 0.5rem;
  color: var(--muted);
  font-size: 0.9375rem;
  line-height: 1.5;
}
.actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem 1.5rem;
  margin-top: 0.7rem;
  font-size: 0.9875rem;
}

@media print {
  .build {
    display: block;
    break-inside: avoid;
  }
}
</style>
