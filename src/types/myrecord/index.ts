
export interface Exercise {
  id: string;
  name: string;
  calories: string;
  duration: string;
  iconPath?: string;
}

export interface DiaryEntry {
  id: string;
  date: string;
  time: string;
  content: string;
}

export type TabType = 'body-record' | 'my-exercise' | 'my-diary';

export interface TabCardProps {
  title: string;
  backgroundImage: string;
  description?: string;
}

export type FilterPeriod = 'day' | 'week' | 'month' | 'year';

