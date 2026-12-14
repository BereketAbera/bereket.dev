<script setup lang="ts">
defineProps<{ title: string }>()
</script>

<template>
  <section class="decision">
    <p class="kicker">
      <span
        class="dot"
        aria-hidden="true"
      />Decision
    </p>
    <h3 class="decision-title">
      {{ title }}
    </h3>
    <dl>
      <div
        v-if="$slots.instead"
        class="decision-row"
      >
        <dt>Instead of</dt>
        <dd><slot name="instead" /></dd>
      </div>
      <div class="decision-row">
        <dt>Why</dt>
        <dd><slot name="why" /></dd>
      </div>
      <div class="decision-row">
        <dt>Cost</dt>
        <dd><slot name="cost" /></dd>
      </div>
    </dl>
  </section>
</template>

<style scoped>
.decision {
  max-width: 44rem;
  margin-block: 2.5rem !important;
  padding: 1.15rem 1.15rem 0.35rem;
  border-radius: 1rem;
  background: var(--paper-2);
}
@media (min-width: 40rem) {
  .decision {
    padding: 1.4rem 1.6rem 0.5rem;
  }
}
.kicker {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-family: var(--font-display);
  font-size: 0.8125rem;
  font-weight: 700;
  line-height: 1.2;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--signal);
}
.dot {
  width: 0.55rem;
  height: 0.55rem;
  border-radius: 50%;
  background: var(--tomato);
}
.decision-title {
  margin-top: 0.45rem !important;
  font-family: var(--font-display);
  font-size: 1.3125rem;
  line-height: 1.25;
  font-weight: 700;
  letter-spacing: -0.01em;
}
.decision dl {
  margin-top: 0.85rem;
  font-size: 1rem;
  line-height: 1.55;
}
.decision-row {
  display: grid;
  gap: 0.2rem;
  padding-block: 0.75rem;
  border-top: 1px solid var(--hair);
}
@media (min-width: 40rem) {
  .decision-row {
    grid-template-columns: 6.5rem minmax(0, 1fr);
    gap: 1.25rem;
  }
}
.decision-row dt {
  padding-top: 0.15rem;
  font-family: var(--font-display);
  font-size: 0.8125rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--muted);
}
</style>
