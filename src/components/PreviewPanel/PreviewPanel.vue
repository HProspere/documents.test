<script setup lang="ts">
import { storeToRefs } from 'pinia';
import { useDocumentsStore } from '@/stores/documentsStore.ts';

const { activeDocument } = storeToRefs(useDocumentsStore());

function saveClick() {
  console.log('[saveClick] activeDocument', activeDocument);
  if (!activeDocument.value?.description) {
      throw new Error('Отсутствуют данные для записи в файл');
    } else if (!activeDocument.value?.name) {
      throw new Error('Не задано имя файла для записи данных');
    }

  const data = new Blob([activeDocument.value.description], { type: 'text/plain' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(data);
  a.download = activeDocument.value.name + '.txt';
  a.click();
  a.remove();
}

function deleteClick() {
  alert('Удаляем картинку!');
}
</script>

<template>
  <div class="preview-panel">
    <div v-if="!activeDocument" class="empty-container">
      <div>Выберите документ, чтобы посмотреть его содержимое</div>
    </div>
    <div v-else class="preview-container">
      <div class="image-container">
        <img
          class="image"
          :src="activeDocument?.image || 'stub.png'"
          onerror="this.src='stub.png'"
          alt="Документ"
        >
      </div>
      <div class="description">
        <div class="caption">
          {{ activeDocument?.name }}
        </div>
        <div class="buttons">
          <button
            class="btn download"
            @click="saveClick"
          >
            Скачать
          </button>
          <button
            :class="['btn', 'delete', '!activeDocument?.image' ? 'disabled' : '']"
            :disabled="!activeDocument?.image"
            @click="deleteClick"
          >
            Удалить
          </button>
        </div>
        <div class="caption">
          Описание
        </div>
        <div class="doc-text">
          {{ activeDocument?.description }}
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
@use "@/styles/colors";
@use "@/styles/sizes";
@use "@/styles/typo";

  .preview-panel {
    flex: 1 1 auto;
    background-color: colors.$background-white;

    height: 100%;
    width: 100%;
    border-left: 1px solid colors.$theme-gray-13;
    border-radius: 0 sizes.$panel-radius sizes.$panel-radius 0;

    padding: 30px;

    .preview-container {
      display: flex;
      gap: 60px;

      .image-container {
        width: 50%;

        .image {
          width: 100%;
          border: 1px solid colors.$theme-gray-13;
          object-fit: scale-down;
          background: none;
        }
      }

      .description {
        width: 50%;

        .caption {
          @include typo.font-h2;
        }

        .buttons {
          margin: 14px 0 47px;

          .btn {
            background: none;
            border: 1px solid;
            padding: 7px 28px;
            border-radius: sizes.$element-radius;

            cursor: pointer;

            &.download {
              margin-right: 17px;
              color: colors.$theme-blue-500;
              border-color: colors.$theme-blue-500;

              &:hover {
                background-color: rgba(colors.$theme-blue-500, 0.1);
              }
            }

            &.delete {
              color: colors.$theme-danger;
              border-color: colors.$theme-danger;

              &:hover {
                background-color: rgba(colors.$theme-danger, 0.1);
              }

              &:disabled {
                color: rgba(colors.$theme-danger, 0.8);
                border-color: rgba(colors.$theme-danger, 0.8);
                background-color: rgba(colors.$theme-danger, 0.05);
                cursor: not-allowed;
              }
            }
          }
        }

        .doc-text {
          @include typo.font-p1-reg;
          color: colors.$font-standard;
          line-height: 1.2;
          margin-top: 14px;
        }
      }
    }

    .empty-container {
      @include typo.font-p1-reg;
      color: colors.$font-standard;
      width: 100%;
      height: 100%;
      background-color: colors.$background-white;

      display: flex;
      align-items: center;
      justify-content: center;
    }

    @media screen and (max-width: 980px) {
      display: flex;
      flex-direction: column;
      padding-right: 15px;
      scrollbar-gutter: stable;

      .preview-container {
        flex: 1 1 0;
        flex-direction: column;
        gap: 60px;
        overflow: auto;

        .image-container,
        .description {
          width: 100%;
        }
      }
    }
  }

</style>