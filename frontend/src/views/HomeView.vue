<script setup lang="ts">
/**
 * HomeView — one-page landing.
 *
 * Section order (AGENTS.md):
 *  1. Hero            #beranda      Phase 4
 *  2. Our School      #our-school   Phase 4
 *  3. Founder         #founder      Phase 4
 *  4. Visi Misi       #visi-misi    Phase 4
 *  5. Curriculum      #curriculum   Phase 5
 *  6. Daily Life      #daily-life   Phase 5
 *  7. Community       #community    Phase 6
 *  8. Momen (opt.)    #momen        Phase 6 (hidden when gallery/ < 3 photos)
 *  9. Admission       #admission    Phase 6
 * 10. Kontak          #kontak       Phase 6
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
  <KontakSection />
</template>
