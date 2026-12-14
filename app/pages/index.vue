<script setup lang="ts">
// The root clips sideways: tape and stickers overhang their cards on purpose, and must not make the page scroll.
import { profile } from '~/data/profile'

usePageMeta({
  title: `${profile.name}, ${profile.title}`,
  description: 'Bereket Abera, senior full-stack engineer, remote from Addis Ababa (UTC+3). I build the whole product: interface, API, AI features and deployment.',
  type: 'profile',
})
useHead({
  link: [{ rel: 'alternate', type: 'application/pdf', href: profile.resumePdf, title: 'Résumé (PDF)' }],
})
</script>

<template>
  <div class="home on-cobalt overflow-x-clip">
    <HomeHero />
    <HomeProof />
    <HomeWork />
    <HomeReference />
    <HomeServices />
    <HomeExperience />
    <HomeContact />
  </div>
</template>
