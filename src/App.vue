<script setup lang="ts">
import Dashboard from '@/components/DocsDashboard/DocsDashboard.vue';

</script>

<template>
  <main class="layout">
    <Dashboard user="Username"/>
  </main>
</template>

<style scoped lang="scss">
@use "@/styles/colors";

.layout {
  width: 100%;
  height: 100%;
  background-color: colors.$background-light;
}
</style>
