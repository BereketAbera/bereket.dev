<script setup lang="ts">
/**
 * Rises into place the first time it scrolls into view. The prerendered HTML is always
 * visible: only content that starts below the first screen is hidden, and only after the
 * page has loaded, so nothing depends on JavaScript to be seen.
 */
const props = withDefaults(defineProps<{
  as?: string
  delay?: number
  /** Distance to rise from, in pixels. */
  y?: number
  /** Degrees to settle from, for pieces that land like paper. */
  rotate?: number
}>(), { as: 'div', delay: 0, y: 28, rotate: 0 })

const [scope, animate] = useAnimate()
const reduced = useReducedMotion()
let observer: IntersectionObserver | undefined
onBeforeUnmount(() => observer?.disconnect())

onMounted(() => {
  const el = scope.value as HTMLElement | null
  if (!el || reduced.value || typeof IntersectionObserver === 'undefined') return
  if (el.getBoundingClientRect().top < window.innerHeight * 0.9) return
  animate(el, { opacity: 0, y: props.y, rotate: props.rotate }, { duration: 0 })
  observer = new IntersectionObserver((entries) => {
    if (!entries.some(entry => entry.isIntersecting)) return
    observer?.disconnect()
    animate(el, { opacity: 1, y: 0, rotate: 0 }, { type: 'spring', bounce: 0.28, duration: 0.8, delay: props.delay })
  }, { rootMargin: '0px 0px -12% 0px' })
  observer.observe(el)
})
</script>

<template>
  <component
    :is="as"
    ref="scope"
  >
    <slot />
  </component>
</template>
