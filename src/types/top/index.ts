
export interface Achievement {
  date: string;
  percentage: number;
}

export interface MealRecord {
  id: string;
  type: 'MORNING' | 'LUNCH' | 'DINNER' | 'SNACK';
  iconPath?: string;
}

export interface Photo {
  id: string;
  imagePath: string;
  alt: string;
  repastTime: string;
  }

export interface Recommendation {
  id: string;
  imagePath: string;
  title: string;
  subtitle: string;
  category: string;
  date: string;
  time: string;
}

export interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'secondary';
  className?: string;
  disabled?: boolean;
}

export interface ChartDataPoint {
  month: string;
  bodyFat: number;
  weight: number;
}

