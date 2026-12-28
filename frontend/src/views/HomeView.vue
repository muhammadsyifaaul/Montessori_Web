<script setup lang="ts">
/**
 * HomeView — one-page landing.
 *
 * Section order:
 *  1. Hero            #beranda
 *  2. Our School      #our-school
 *  3. Founder         #founder
 *  4. Visi Misi       #visi-misi
 *  5. Curriculum      #curriculum
 *  6. Art & Craft     #art-craft
 *  7. Daily Life      #daily-life
 *  8. Community       #community
 *  9. Momen (opt.)    #momen
 * 10. Admission       #admission
 * 11. FAQ             #faq
 * 12. Kontak          #kontak
 */
import HeroSection       from '@/components/sections/HeroSection.vue'
import TaglineStrip      from '@/components/sections/TaglineStrip.vue'
import OurSchoolSection  from '@/components/sections/OurSchoolSection.vue'
import FounderSection    from '@/components/sections/FounderSection.vue'
import VisiMisiSection   from '@/components/sections/VisiMisiSection.vue'
import CurriculumSection from '@/components/sections/CurriculumSection.vue'
import ArtCraftSection   from '@/components/sections/ArtCraftSection.vue'
import DailyLifeSection  from '@/components/sections/DailyLifeSection.vue'
import CommunitySection  from '@/components/sections/CommunitySection.vue'
import MomenSection      from '@/components/sections/MomenSection.vue'
import AdmissionSection  from '@/components/sections/AdmissionSection.vue'
import FaqSection        from '@/components/sections/FaqSection.vue'
import KontakSection     from '@/components/sections/KontakSection.vue'
</script>

<template>
  <HeroSection />
  <TaglineStrip />
  <OurSchoolSection />
  <FounderSection />
  <VisiMisiSection />
  <CurriculumSection />
  <ArtCraftSection />
  <DailyLifeSection />
  <CommunitySection />
  <MomenSection />
  <AdmissionSection />
  <FaqSection />
  <KontakSection />
</template>
