<template>
  <!--
    Leaf ornament — thin line style, wood-400 stroke.
    Used in Curriculum and Community / Memetik panels.
  -->
  <svg
    viewBox="0 0 200 200"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    focusable="false"
    class="w-full h-full"
  >
    <!-- Main leaf -->
    <path
      d="M100 160 C60 140, 40 100, 50 60 C60 30, 100 20, 100 20
         C100 20, 140 30, 150 60 C160 100, 140 140, 100 160Z"
      stroke="var(--color-wood-400)" stroke-width="1.5" fill="none"
    />
    <!-- Central vein -->
    <path d="M100 160 C100 130, 100 60, 100 20" stroke="var(--color-wood-400)" stroke-width="1.5" fill="none"/>
    <!-- Side veins left -->
    <path d="M100 110 C85 102, 70 95, 58 90" stroke="var(--color-wood-400)" stroke-width="1" fill="none"/>
    <path d="M100 90  C85  82, 68  75, 56 68" stroke="var(--color-wood-400)" stroke-width="1" fill="none"/>
    <path d="M100 70  C87  63, 72  56, 62 50" stroke="var(--color-wood-400)" stroke-width="1" fill="none"/>
    <!-- Side veins right -->
    <path d="M100 110 C115 102, 130 95, 142 90" stroke="var(--color-wood-400)" stroke-width="1" fill="none"/>
    <path d="M100 90  C115  82, 132  75, 144 68" stroke="var(--color-wood-400)" stroke-width="1" fill="none"/>
    <path d="M100 70  C113  63, 128  56, 138 50" stroke="var(--color-wood-400)" stroke-width="1" fill="none"/>
    <!-- Small stem -->
    <path d="M100 160 Q95 175 90 180" stroke="var(--color-wood-400)" stroke-width="1.5" fill="none"/>
  </svg>
</template>
