<script setup lang="ts">
import type { EvidenceKind } from '~/data/types'
import { evidenceLabel } from '~/data/work'

const props = defineProps<{ kind: EvidenceKind }>()
/** Filled dot: running, in production or as a live reference build. Hollow ring: still being built. */
const shipped = computed(() => props.kind !== 'product')
</script>

<template>
  <span class="inline-flex items-baseline gap-2 font-semibold">
    <span
      aria-hidden="true"
      class="mark"
      :class="{ shipped }"
    />
    <span>{{ evidenceLabel[kind] }}</span>
  </span>
</template>

<style scoped>
.mark {
  display: inline-block;
  flex-shrink: 0;
  width: 0.6rem;
  height: 0.6rem;
  border-radius: 50%;
  border: 2px solid currentColor;
}
.mark.shipped {
  border-color: var(--mint-ink);
  background: var(--mint-ink);
}
@media (prefers-color-scheme: dark) {
  .mark.shipped {
    border-color: var(--mint);
    background: var(--mint);
  }
}
</style>
