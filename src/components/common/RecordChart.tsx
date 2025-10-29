'use client';

import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Tooltip } from 'recharts';
import { ChartDataPoint } from '@/types/top';

interface RecordChartProps {
  data: ChartDataPoint[];
}

const RecordChart: React.FC<RecordChartProps> = ({ data }) => {
  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-[#414141] px-4 rounded-sm shadow-lg border border-[#777777]">
          <p className="text-white text-[12px] leading-[17px] font-normal mb-2">
            {label}
          </p>
          <div className="flex flex-col gap-1">
            {payload.map((entry: any, index: number) => (
              <div key={index} className="flex items-center gap-2">
                <div 
                  className="w-2 h-2 rounded-full" 
                  style={{ backgroundColor: entry.color }}
                />
                <span className="text-[11px] leading-[16px] font-light" style={{ color: entry.color }}>
                  {entry.dataKey === 'bodyFat' ? '体脂肪率' : '体重'}: {entry.value}
                  {entry.dataKey === 'bodyFat' ? '%' : 'kg'}
                </span>
              </div>
            ))}
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <section className="w-full bg-[#414141]">
      <div className="max-w-[1280px] mx-auto px-4">
        <div className="w-full h-[316px]">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart
              data={data}
              margin={{ top: 20, right: 10, left: 10, bottom: 20 }}
              className="day_ne"
            >
              <CartesianGrid 
                strokeDasharray="0" 
                stroke="#555555" 
                vertical={true}
                horizontal={false}
              />
              
              <XAxis 
                dataKey="month" 
                stroke="transparent"
                tick={{ fill: '#ffffff', fontSize: 11 }}
                axisLine={true}
                tickLine={true}
                padding={{ left: 10, right: 10 }}
              />
              
              <YAxis 
                hide={true}
                domain={[0, 120]}
              />

              <Tooltip 
                content={<CustomTooltip />}
                cursor={{ stroke: '#777777', strokeWidth: 1, strokeDasharray: '5 5' }}
              />
              
              <Line 
                type="monotone" 
                dataKey="bodyFat" 
                stroke="#FFCC21" 
                strokeWidth={2}
                dot={{ fill: '#FFCC21', r: 3, strokeWidth: 0 }}
                activeDot={{ r: 6, fill: '#FFCC21', strokeWidth: 2, stroke: '#fff' }}
              />
              
              <Line 
                type="monotone" 
                dataKey="weight" 
                stroke="#8FE9D0" 
                strokeWidth={2}
                dot={{ fill: '#8FE9D0', r: 3, strokeWidth: 0 }}
                activeDot={{ r: 6, fill: '#8FE9D0', strokeWidth: 2, stroke: '#fff' }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </section>
  );
};

export default RecordChart;

