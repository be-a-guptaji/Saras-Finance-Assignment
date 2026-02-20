<script setup lang="ts">
import { useSearch } from "@/composables/useSearch";
import type { DataType } from "@/types/search";
import { computed, ref, watch } from "vue";
import Loader from "./Loader.vue";
import NoResult from "./NoResult.vue";
import SearchResultList from "./SearchResultList.vue";
import Pagination from "./Pagination.vue";
import SearchResultItem from "./SearchResultItem.vue";

const search = ref("");
const data = ref<DataType[]>([]);
const page = ref(0);
const limit = ref(0);
const isLoading = ref(false);
const isSelected = ref(-1);
const selectedItem = ref<DataType | null>(null);

watch(isSelected, (newValue) => {
  if (newValue === -1) {
    selectedItem.value = null;
    return;
  }

  const item = data.value.find((item) => item.id === newValue);
  if (!item) {
    isSelected.value = -1;
  }

  selectedItem.value = item || null;
});

let timeout: ReturnType<typeof setTimeout> | null = null;

watch(
  search,
  (newValue) => {
    if (timeout) {
      clearTimeout(timeout);
    }

    timeout = setTimeout(async () => {
      try {
        isLoading.value = true;
        data.value = [];
        limit.value = 0;
        page.value = 0;
        const { data: newData, limit: newLimit } = await useSearch(newValue, page.value);
        data.value = newData;
        limit.value = newLimit;
      } finally {
        isLoading.value = false;
      }
    }, 1000);
  },
  { immediate: true }
);

watch(page, async (newValue) => {
  try {
    isLoading.value = true;
    data.value = [];
    limit.value = 0;
    const { data: newData, limit: newLimit } = await useSearch(search.value, newValue);
    data.value = newData;
    limit.value = newLimit;
  } finally {
    isLoading.value = false;
  }
});
</script>

<template>
  <div class="flex flex-col gap-2">
    <div
      class="flex w-screen justify-between bg-white px-4 text-black transition-colors duration-300 md:px-24 dark:bg-black dark:text-white"
    >
      <div
        class="flex w-full items-center justify-center gap-2 rounded-2xl border border-black/25 bg-black/10 transition-all duration-300 dark:border-white/25 dark:bg-white/10"
      >
        <input
          type="text"
          v-model="search"
          placeholder="Search"
          class="h-12 w-[96%] rounded-full border-gray-300 p-3 text-lg text-black outline-none dark:text-white"
        />
        <button class="size-8 cursor-pointer pr-1">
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
            class="size-full text-black transition-colors duration-300 dark:text-white"
          >
            <path d="m21 21-4.34-4.34" />
            <circle cx="11" cy="11" r="8" />
          </svg>
        </button>
      </div>
    </div>

    <div class="px-4 md:px-24">
      <Loader v-if="isLoading" />
      <NoResult v-else-if="!data.length && search" />
      <SearchResultList
        v-else-if="data.length && !selectedItem"
        :data="data"
        @setIsSelected="isSelected = $event"
      />
      <SearchResultItem v-if="selectedItem" :data="selectedItem" @close="isSelected = -1" />
    </div>

    <div class="my-4 px-4 md:px-24">
      <Pagination v-if="data.length && !selectedItem" :page :limit @prev="page--" @next="page++" />
    </div>
  </div>
</template>
