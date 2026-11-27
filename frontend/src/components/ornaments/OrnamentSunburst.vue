<template>
  <!--
    Sunburst ornament — thin line style, wood-400 stroke.
    Used in Hero right half and Founder panel fallback.
  -->
  <svg
    viewBox="0 0 200 200"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    focusable="false"
    class="w-full h-full"
  >
    <!-- Outer rays (24 spokes) -->
    <g stroke="var(--color-wood-400)" stroke-width="1.5" stroke-linecap="round">
      <line x1="100" y1="10"  x2="100" y2="30"  transform="rotate(0   100 100)"/>
      <line x1="100" y1="10"  x2="100" y2="30"  transform="rotate(15  100 100)"/>
      <line x1="100" y1="10"  x2="100" y2="30"  transform="rotate(30  100 100)"/>
      <line x1="100" y1="10"  x2="100" y2="30"  transform="rotate(45  100 100)"/>
      <line x1="100" y1="10"  x2="100" y2="30"  transform="rotate(60  100 100)"/>
      <line x1="100" y1="10"  x2="100" y2="30"  transform="rotate(75  100 100)"/>
      <line x1="100" y1="10"  x2="100" y2="30"  transform="rotate(90  100 100)"/>
      <line x1="100" y1="10"  x2="100" y2="30"  transform="rotate(105 100 100)"/>
      <line x1="100" y1="10"  x2="100" y2="30"  transform="rotate(120 100 100)"/>
      <line x1="100" y1="10"  x2="100" y2="30"  transform="rotate(135 100 100)"/>
      <line x1="100" y1="10"  x2="100" y2="30"  transform="rotate(150 100 100)"/>
      <line x1="100" y1="10"  x2="100" y2="30"  transform="rotate(165 100 100)"/>
      <line x1="100" y1="10"  x2="100" y2="30"  transform="rotate(180 100 100)"/>
      <line x1="100" y1="10"  x2="100" y2="30"  transform="rotate(195 100 100)"/>
      <line x1="100" y1="10"  x2="100" y2="30"  transform="rotate(210 100 100)"/>
      <line x1="100" y1="10"  x2="100" y2="30"  transform="rotate(225 100 100)"/>
      <line x1="100" y1="10"  x2="100" y2="30"  transform="rotate(240 100 100)"/>
      <line x1="100" y1="10"  x2="100" y2="30"  transform="rotate(255 100 100)"/>
      <line x1="100" y1="10"  x2="100" y2="30"  transform="rotate(270 100 100)"/>
      <line x1="100" y1="10"  x2="100" y2="30"  transform="rotate(285 100 100)"/>
      <line x1="100" y1="10"  x2="100" y2="30"  transform="rotate(300 100 100)"/>
      <line x1="100" y1="10"  x2="100" y2="30"  transform="rotate(315 100 100)"/>
      <line x1="100" y1="10"  x2="100" y2="30"  transform="rotate(330 100 100)"/>
      <line x1="100" y1="10"  x2="100" y2="30"  transform="rotate(345 100 100)"/>
    </g>
    <!-- Concentric circles -->
    <circle cx="100" cy="100" r="58" stroke="var(--color-wood-400)" stroke-width="1.5" fill="none"/>
    <circle cx="100" cy="100" r="40" stroke="var(--color-wood-400)" stroke-width="1.5" fill="none"/>
    <circle cx="100" cy="100" r="10" stroke="var(--color-wood-400)" stroke-width="1.5" fill="none"/>
  </svg>
</template>
