<script setup lang="ts">
import { profile } from '~/data/profile'

usePageMeta({
  title: 'Résumé',
  description: `Résumé of ${profile.name}, ${profile.title.toLowerCase()} in ${profile.location} (${profile.utcOffset}): experience, skills, projects and education, also as a PDF.`,
  type: 'profile',
})
useHead({
  link: [{ rel: 'alternate', type: 'application/pdf', href: profile.resumePdf, title: 'Résumé (PDF)' }],
})
</script>

<template>
  <div class="desk on-cobalt">
    <!-- The résumé is a sheet of paper on the cobalt desk; printed, it is only the sheet. -->
    <div class="wrap pt-10 pb-16 lg:pt-14 lg:pb-24">
      <ResumeDocument />
    </div>
  </div>
</template>

<style scoped>
@media print {
  .desk {
    background: none;
    color: #000;
  }
  .desk > .wrap {
    max-width: none;
    padding: 0;
  }
}
</style>
