import { ChartDataPoint } from '@/types/top';

// Data theo ngày (日)
export const dayChartData: ChartDataPoint[] = [
  { month: '5/1', bodyFat: 60, weight: 48 },
  { month: '5/5', bodyFat: 62, weight: 49 },
  { month: '5/8', bodyFat: 61, weight: 47 },
  { month: '5/10', bodyFat: 59, weight: 46 },
  { month: '5/12', bodyFat: 58, weight: 46 },
  { month: '5/15', bodyFat: 59, weight: 47 },
  { month: '5/17', bodyFat: 57, weight: 45 },
  { month: '5/20', bodyFat: 58, weight: 46 },
  { month: '5/21', bodyFat: 56, weight: 45 },
];

// Data theo tuần (週)
export const weekChartData: ChartDataPoint[] = [
  { month: '2月1週', bodyFat: 70, weight: 60 },
  { month: '2月2週', bodyFat: 69, weight: 59 },
  { month: '2月3週', bodyFat: 68, weight: 58 },
  { month: '2月4週', bodyFat: 67, weight: 57 },
  { month: '3月1週', bodyFat: 66, weight: 55 },
  { month: '3月2週', bodyFat: 65, weight: 53 },
  { month: '3月3週', bodyFat: 64, weight: 51 },
  { month: '3月4週', bodyFat: 63, weight: 50 },
  { month: '4月1週', bodyFat: 61, weight: 49 },
  { month: '4月2週', bodyFat: 60, weight: 48 },
  { month: '4月3週', bodyFat: 59, weight: 47 },
  { month: '5月1週', bodyFat: 58, weight: 45 },
];

// Data theo tháng (月)
export const monthChartData: ChartDataPoint[] = [
  { month: '6月', bodyFat: 100, weight: 95 },
  { month: '7月', bodyFat: 95, weight: 85 },
  { month: '8月', bodyFat: 80, weight: 75 },
  { month: '9月', bodyFat: 85, weight: 82 },
  { month: '10月', bodyFat: 78, weight: 70 },
  { month: '11月', bodyFat: 72, weight: 68 },
  { month: '12月', bodyFat: 85, weight: 65 },
  { month: '1月', bodyFat: 75, weight: 62 },
  { month: '2月', bodyFat: 68, weight: 58 },
  { month: '3月', bodyFat: 65, weight: 50 },
  { month: '4月', bodyFat: 60, weight: 48 },
  { month: '5月', bodyFat: 58, weight: 45 }
];

// Data theo năm (年)
export const yearChartData: ChartDataPoint[] = [
  { month: '2017', bodyFat: 110, weight: 105 },
  { month: '2018', bodyFat: 100, weight: 95 },
  { month: '2019', bodyFat: 88, weight: 82 },
  { month: '2020', bodyFat: 75, weight: 70 },
  { month: '2021', bodyFat: 58, weight: 45 },
];

// Backward compatibility - giữ lại export cũ
export const bodyRecordChartData: ChartDataPoint[] = monthChartData;

