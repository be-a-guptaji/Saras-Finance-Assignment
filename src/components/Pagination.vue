<script setup lang="ts">
const { page, limit } = defineProps<{
  page: number;
  limit: number;
}>();

const emit = defineEmits<{
  (e: "prev"): void;
  (e: "next"): void;
}>();
</script>

<template>
  <div class="flex items-center justify-center gap-2">
    <button
      class="rotate-90 cursor-pointer rounded-lg border-2 bg-black/10 p-2 disabled:cursor-not-allowed dark:bg-white/10"
      :disabled="page === 0"
      @click="$emit('prev')"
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
        <path d="M12 5v14" />
        <path d="m19 12-7 7-7-7" />
      </svg>
    </button>
    <div class="rounded-lg border-2 bg-black/10 p-2 px-4 dark:bg-white/10">
      {{ page + 1 }} of {{ limit }}
    </div>
    <button
      class="-rotate-90 cursor-pointer rounded-lg border-2 bg-black/10 p-2 disabled:cursor-not-allowed dark:bg-white/10"
      :disabled="page + 1 >= limit"
      @click="$emit('next')"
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
        <path d="M12 5v14" />
        <path d="m19 12-7 7-7-7" />
      </svg>
    </button>
  </div>
</template>
