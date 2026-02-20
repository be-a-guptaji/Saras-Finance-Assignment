<script setup lang="ts">
import type { DataType } from "@/types/search";

const { data } = defineProps<{
  data: DataType;
}>();

const emit = defineEmits<{
  (e: "close"): void;
}>();
</script>

<template>
  <div
    class="h-[68.5vh] rounded-2xl border border-black/25 bg-black/10 p-4 px-8 text-3xl font-bold text-black transition-colors duration-300 dark:border-white/25 dark:bg-white/10 dark:text-white"
  >
    <div class="flex items-center justify-between">
      <h2 class="mb-2 text-center">
        {{ data.title }}
      </h2>
      <button
        class="cursor-pointer rounded-lg border-2 bg-black/10 p-2 dark:bg-white/10"
        @click="$emit('close')"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
          class=""
        >
          <path d="M18 6 6 18" />
          <path d="m6 6 12 12" />
        </svg>
      </button>
    </div>
    <p class="text-center text-xl text-gray-600 dark:text-gray-400">
      {{ data.snippet }}
    </p>
  </div>
</template>
