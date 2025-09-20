import type { TestDocument } from '@/types/documents.ts';

export default interface DocumentsListItemProps {
  /**
   * Документ для превью
   * @default unknown
   */
  document: TestDocument;
}
