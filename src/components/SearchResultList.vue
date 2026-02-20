<script setup lang="ts">
import type { DataType } from "@/types/search";

const { data } = defineProps<{
  data: DataType[];
}>();

const emit = defineEmits<{
  (e: "setIsSelected", id: number): void;
}>();
</script>

<template>
  <div
    class="w-full rounded-xl border border-black/25 bg-black/10 p-4 transition-all duration-300 dark:border-white/25 dark:bg-white/10"
  >
    <ul class="grid grid-cols-2 gap-4">
      <li
        v-for="item in data"
        :key="item.id"
        class="rounded-xl border border-black/25 bg-white p-4 transition-all duration-300 hover:shadow-md dark:border-white/25 dark:bg-black dark:shadow-white/75"
      >
        <button
          type="button"
          class="w-full cursor-pointer text-left"
          @click="$emit('setIsSelected', item.id)"
        >
          <h3 class="text-lg font-semibold">
            {{ item.title }}
          </h3>

          <p class="mt-1 text-sm text-gray-600 dark:text-gray-400">
            {{ item.snippet }}
          </p>
        </button>
      </li>
    </ul>
  </div>
</template>
