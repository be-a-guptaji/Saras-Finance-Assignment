<script setup lang="ts">
import ToggleButton from "./ToggleButton.vue";
</script>

<template>
  <div
    class="mt-8 flex w-screen justify-between bg-white px-4 text-black transition-colors duration-300 md:mt-0 md:p-4 md:px-24 dark:bg-black dark:text-white"
  >
    <div class="flex h-full items-center gap-4">
      <img
        src="/logo.jpg"
        alt="logo"
        class="size-8 transition-all duration-300 md:size-12 dark:invert"
      />
      <span class="text-3xl font-bold text-black transition-all duration-300 dark:text-white">
        Saras Finance
      </span>
    </div>
    <ToggleButton />
  </div>
</template>
