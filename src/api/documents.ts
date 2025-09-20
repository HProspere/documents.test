import type { TestDocument } from '@/types/documents.ts';

const baseUrl = import.meta.env.VITE_BASE_URL;

export async function fetchDocuments(search?: string): Promise<TestDocument[]> {
  return fetch(baseUrl + '/user/docs' + (search ? `?search=${search}` : ''))
  .then(response => response.json());
}
