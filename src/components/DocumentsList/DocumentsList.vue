<script setup lang="ts">
import { storeToRefs } from 'pinia';
import { useDocumentsStore } from '@/stores/documentsStore.ts';
import DocumentsListItem from '@/components/DocumentsList/DocumentsListItem.vue';

const { documents, search, loading, errorMessage } = storeToRefs(useDocumentsStore());

</script>

<template>
  <div class="docs-list">
      <div class="header">Поиск документа</div>
      <input
        class="search-field"
        type="text"
        v-model="search"
        placeholder="Введите ID документа"
      >
    <div class="header">
      Результаты
    </div>
    <div v-if="loading" class="loading">
      <div class="loader"></div>
    </div>
    <div v-else-if="errorMessage.length" class="error-message">
      {{ errorMessage }}
    </div>
    <div v-else-if="documents.length" class="list">
      <documents-list-item
        v-for="(doc) in documents"
        :key="doc.id"
        :document="doc"
      />
    </div>
    <div v-else class="no-documents">
      Ничего не найдено
    </div>
  </div>
</template>

<style scoped lang="scss">
@use "@/styles/colors";
@use "@/styles/sizes";
@use "@/styles/typo";

  .docs-list {
    flex: 1 1 auto;
    display: flex;
    flex-direction: column;

    height: 100%;
    width: 282px;
    border-radius: sizes.$panel-radius 0 0 sizes.$panel-radius;

    padding: 27px 0;

    user-select: none;

    .header {
      @include typo.font-h2;
      color: colors.$font-black;
      padding: 0 22px 0 20px;
    }

    .search-field {
      @include typo.font-p1-reg;
      color: colors.$font-dark;
      background-color: colors.$background-white;

      border: 1.5px solid colors.$theme-gray-200;
      border-radius: sizes.$element-radius;

      margin: 14px 22px 29px 20px;
      padding: 16px 24px;

      &::placeholder {
        color: colors.$font-standard;
      }

      &:hover,
      &:active,
      &:focus,
      &:focus-visible {
        border: 1.5px solid colors.$theme-dark;
      }
    }

    .list {
      flex: 1 1 0;
      display: flex;
      flex-direction: column;
      gap: 18px;
      padding: 18px 7px 18px 20px;

      min-height: 0;
      overflow: auto;

      scrollbar-gutter: stable;
    }

    .no-documents {
      @include typo.font-p1-reg;
      color: colors.$font-standard;
      padding: 14px 22px 0 20px;
    }

    .error-message {
      @include typo.font-p1-reg;
      color: colors.$theme-danger;
      line-height: 1.2;
      padding: 14px 22px 0 20px;
    }

    .loading {
      width: 100%;
      height: 100%;
      display: flex;
      align-items: start;
      justify-content: center;
      padding-top: 15%;

      .loader {
        @keyframes spinner-border {
          100% {
            transform: rotate(360deg);
          }
        }

        width: 15%;
        aspect-ratio: 1 / 1;
        background: none;
        border: 3px solid colors.$theme-gray-63;
        border-top: none;
        border-left: none;
        border-radius: 50%;
        -webkit-animation: .75s linear infinite spinner-border;
        animation: .75s linear infinite spinner-border;
      }
    }
  }
</style>