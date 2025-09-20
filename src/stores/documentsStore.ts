import { defineStore } from 'pinia';
import { computed, ref, watch } from 'vue';
import type { TestDocument } from '@/types/documents.ts';
import { fetchDocuments } from '@/api/documents.ts';

export const useDocumentsStore = defineStore('documents', () => {
  const documents = ref<TestDocument[]>([]);
  const search = ref<string>('');
  const loading = ref<boolean>(false);
  const errorMessage = ref<string>('');
  const activeDocumentId = ref<number | null>(null);
  const activeDocument = computed(() => documents.value.find(doc => doc.id === activeDocumentId.value));

  watch(() => search.value, () => {
    loading.value = true;
    errorMessage.value = '';

    fetchDocuments(search.value)
      .then((docs: TestDocument[]) => {
        documents.value = [...docs];
      })
      .catch((err: Error) => {
        documents.value = [];
        errorMessage.value = err.message;
      })
      .finally(() => {
        if (documents.value
          .findIndex(doc => doc.id === activeDocumentId.value) < 0
        ) {
          setActiveDocument();
        }
        loading.value = false;
      })
  },
    { immediate: true })

  function setActiveDocument(docId?: number) {
    activeDocumentId.value = docId || null;
  }

  return {
    documents,
    activeDocument,
    search,
    loading,
    errorMessage,
    setActiveDocument,
  };
})