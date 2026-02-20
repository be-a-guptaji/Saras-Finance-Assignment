<script setup lang="ts">
import { ref, watch, onMounted } from "vue";

const root = document.documentElement;

// Detect initial theme
const getInitialTheme = () => {
  const saved = localStorage.getItem("theme");
  if (saved) return saved === "dark";

  return window.matchMedia("(prefers-color-scheme: dark)").matches;
};

const isDark = ref(getInitialTheme());

// Apply theme on mount
onMounted(() => {
  root.classList.toggle("dark", isDark.value);
});

// Watch for changes
watch(isDark, (value) => {
  root.classList.toggle("dark", value);
  localStorage.setItem("theme", value ? "dark" : "light");
});
</script>

<template>
  <button
    class="relative flex cursor-pointer items-center justify-center gap-4 rounded-full bg-black px-4 py-2 transition duration-300 dark:bg-white"
    @click="isDark = !isDark"
  >
    <div
      class="absolute size-11 -translate-x-6 scale-75 rounded-full bg-white mix-blend-difference transition-all duration-300 md:scale-100 dark:translate-x-6"
    ></div>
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
      class="-translate-x-1 text-black transition-colors duration-300"
    >
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2" />
      <path d="M12 20v2" />
      <path d="m4.93 4.93 1.41 1.41" />
      <path d="m17.66 17.66 1.41 1.41" />
      <path d="M2 12h2" />
      <path d="M20 12h2" />
      <path d="m6.34 17.66-1.41 1.41" />
      <path d="m19.07 4.93-1.41 1.41" />
    </svg>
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
      class="translate-x-1 text-white transition-colors duration-300"
    >
      <path
        d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"
      />
    </svg>
  </button>
</template>
