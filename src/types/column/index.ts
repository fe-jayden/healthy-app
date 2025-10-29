export type ColumnCategory = 'recommended' | 'diet' | 'beauty' | 'health';

export interface ColumnArticle {
  id: string;
  title: string;
  imagePath: string;
  date: string;
  time: string;
  tags: string[];
  category: ColumnCategory;
}

export interface CategoryTabProps {
  label: string;
  subtitle: string;
  category: ColumnCategory;
  isActive: boolean;
  onClick: () => void;
}

export interface ColumnCardProps {
  article: ColumnArticle;
}

