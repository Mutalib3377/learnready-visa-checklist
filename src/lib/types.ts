export interface Document {
  name: string;
  tip: string;
  important: boolean;
  status: 'got' | 'progress' | 'missing';
}

export interface Category {
  name: string;
  documents: Document[];
}

export interface ChecklistData {
  visa_name: string;
  categories: Category[];
  tips: string[];
}
