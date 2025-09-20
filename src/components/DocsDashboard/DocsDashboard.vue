<script setup lang="ts">
import type DocsDashboardProps from './DocsDashboard.interface.ts';
import DocumentsList from '@/components/DocumentsList/DocumentsList.vue';
import PreviewPanel from '@/components/PreviewPanel/PreviewPanel.vue';

const { title = 'MyApp', user } = defineProps<DocsDashboardProps>();
</script>

<template>
  <div class="dashboard">
    <header class="app-header">
      <div class="app-title">{{ title }}</div>
      <div class="user-name">{{ user }}</div>
    </header>

    <div class="app-content">
      <documents-list />
      <preview-panel />
    </div>
  </div>
</template>

<style scoped lang="scss">
@use "@/styles/colors";
@use "@/styles/sizes";
@use "@/styles/typo";

.dashboard {
  max-width: 1366px;
  height: 100%;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  padding: 40px 50px 58px;

  .app-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    color: colors.$font-black;

    margin-bottom: 35px;

    .app-title {
      @include typo.font-h1;
      user-select: none;
    }

    .user-name {
      @include typo.font-p2-reg;
      user-select: none;
    }
  }

  .app-content {
    flex: 1 1 auto;

    display: flex;
    gap: 0;
    background-color: colors.$background-middle;

    border: none;
    border-radius: sizes.$panel-radius;

    box-shadow: colors.$theme-shadow-10;
  }
}

</style>