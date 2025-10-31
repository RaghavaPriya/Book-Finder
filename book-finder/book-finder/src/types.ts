export interface Book {
  key: string;
  title: string;
  author: string;
  authors: string[];
  coverUrl: string | null;
  firstPublishYear?: number;
  isbn?: string;
  publisher?: string;
  subjects: string[];
  pageCount?: number;
}

export type SearchType = 'title' | 'author' | 'subject';
