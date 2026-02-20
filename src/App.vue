<script setup lang="ts">
import Header from "./components/Header.vue";
import SearchBar from "./components/SearchBar.vue";
</script>

<template>
  <div
    class="flex min-h-screen w-screen flex-col gap-4 bg-white text-black transition-colors duration-300 dark:bg-black dark:text-white"
  >
    <Header />
    <SearchBar />
  </div>
</template>
