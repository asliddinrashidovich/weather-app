<script setup lang="ts">
const isDark = useState("theme", () => false);
useHead({
  link: [
    {
      rel: "preconnect",
      href: "https://fonts.googleapis.com",
    },
    {
      rel: "preconnect",
      href: "https://fonts.gstatic.com",
      crossorigin: "",
    },
    {
      rel: "stylesheet",
      href: "https://fonts.googleapis.com/css2?family=Montserrat:wght@100..900&display=swap",
    },
  ],
});
</script>

<template>
  <div :class="{ dark: isDark }">
    <NuxtRouteAnnouncer />
    <NuxtPage />
  </div>
</template>
