import React from 'react';
import MealRecordCard from './Hex';
import { MealRecord } from '@/types/top';

interface BodyRecordSectionProps {
  mealRecords: MealRecord[];
}

const BodyRecordSection: React.FC<BodyRecordSectionProps> = ({ mealRecords }) => {
  return (
    <section className="max-w-[960px] mx-auto px-4 py-14">
      <div className="flex-center gap-x-28">
        {mealRecords.map((record) => (
          <MealRecordCard key={record.id} record={record} />
        ))}
      </div>
    </section>
  );
};

export default BodyRecordSection;

