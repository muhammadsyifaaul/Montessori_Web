<template>
  <!--
    Speech-bubble ornament — thin line style, wood-400 stroke.
    Used in Community / Open Talk panel.
  -->
  <svg
    viewBox="0 0 200 200"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    focusable="false"
    class="w-full h-full"
  >
    <!-- Main bubble -->
    <rect x="30" y="40" width="110" height="72" rx="12" ry="12"
          stroke="var(--color-wood-400)" stroke-width="1.5" fill="none"/>
    <path d="M55 112 L45 132 L70 112Z" stroke="var(--color-wood-400)" stroke-width="1.5"
          fill="none" stroke-linejoin="round"/>
    <!-- Small dots inside main bubble -->
    <circle cx="70"  cy="76" r="4" stroke="var(--color-wood-400)" stroke-width="1.5" fill="none"/>
    <circle cx="85"  cy="76" r="4" stroke="var(--color-wood-400)" stroke-width="1.5" fill="none"/>
    <circle cx="100" cy="76" r="4" stroke="var(--color-wood-400)" stroke-width="1.5" fill="none"/>
    <!-- Secondary bubble (overlapping, top-right) -->
    <rect x="100" y="60" width="72" height="52" rx="10" ry="10"
          stroke="var(--color-wood-400)" stroke-width="1.5" fill="none"/>
    <path d="M148 112 L162 128 L140 112Z" stroke="var(--color-wood-400)" stroke-width="1.5"
          fill="none" stroke-linejoin="round"/>
    <!-- Dots inside secondary bubble -->
    <circle cx="124" cy="86" r="3.5" stroke="var(--color-wood-400)" stroke-width="1.5" fill="none"/>
    <circle cx="136" cy="86" r="3.5" stroke="var(--color-wood-400)" stroke-width="1.5" fill="none"/>
  </svg>
</template>
