<script setup lang="ts">
import type DocumentsListItemProps from '@/components/DocumentsList/DocumentsListItem.interface.ts';
import { useDocumentsStore } from '@/stores/documentsStore.ts';
import { storeToRefs } from 'pinia';

const { document } = defineProps<DocumentsListItemProps>();
const documentsStore = useDocumentsStore();
const { activeDocument } = storeToRefs(documentsStore);

</script>

<template>
  <div
    :class="['doc-item', activeDocument?.id === document.id ? 'selected' : '']"
    @click="documentsStore.setActiveDocument(document.id)"
  >
    <img class="image" :src="document.image || 'stub.png'" onerror="this.src='stub.png'" alt="Документ">
    <div class="doc-info">
      <p class="doc-name">{{ document.name }}</p>
      <p class="doc-size">{{ Math.round(document.description.length / 10.24) / 100 }} MB</p>
    </div>
  </div>
</template>

<style scoped lang="scss">
@use "@/styles/colors";
@use "@/styles/sizes";
@use "@/styles/typo";

.doc-item {
  width: 100%;
  height: 70px;
  background-color: colors.$background-white;
  box-shadow: colors.$theme-shadow-10;
  border: 1px solid colors.$background-white;

  display: flex;
  align-items: center;

  user-select: none;
  cursor: pointer;

  &:hover {
    box-shadow: colors.$theme-shadow-10-hover;
  }

  &:active {
    box-shadow: colors.$theme-shadow-10-click;
  }

  .image {
    height: 100%;
    aspect-ratio: 1/1;
    object-fit: scale-down;
    flex: 0 0 auto;
    background: none;
    margin: 4px;
  }

  .doc-info {
    padding: 10px;
    flex: 1 1 auto;
    height: 100%;
    display: flex;
    flex-direction: column;
    justify-content: center;

    .doc-name {
      @include typo.font-h3;
      margin-bottom: 6px;
      text-overflow: ellipsis;
    }

    .doc-size {
      @include typo.font-p1-reg;
      color: colors.$font-standard;
    }
  }

  &.selected {
    border: 1px solid colors.$theme-blue-500;

    .doc-info {
      background-color: colors.$theme-blue-500;
    }
    .doc-name,
    .doc-size {
      color: colors.$font-white;
    }
  }
}
</style>