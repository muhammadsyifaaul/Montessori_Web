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
 *  6. Daily Life      #daily-life
 *  7. Community       #community
 *  8. Momen (opt.)    #momen
 *  9. Admission       #admission
 * 10. FAQ             #faq
 * 11. Kontak          #kontak
 */
import HeroSection       from '@/components/sections/HeroSection.vue'
import TaglineStrip      from '@/components/sections/TaglineStrip.vue'
import OurSchoolSection  from '@/components/sections/OurSchoolSection.vue'
import FounderSection    from '@/components/sections/FounderSection.vue'
import VisiMisiSection   from '@/components/sections/VisiMisiSection.vue'
import CurriculumSection from '@/components/sections/CurriculumSection.vue'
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
  <DailyLifeSection />
  <CommunitySection />
  <MomenSection />
  <AdmissionSection />
  <FaqSection />
  <KontakSection />
</template>
