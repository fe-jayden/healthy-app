'use client';

import React from 'react';
import ExerciseItem from './ExerciseItem';
import { Exercise } from '@/types/myrecord';

interface ExerciseTabProps {
  exercises: Exercise[];
}

const ExerciseTab: React.FC<ExerciseTabProps> = ({ exercises }) => {
  return (
    <div className="w-full bg-[#414141] p-6">
      <div className="flex items-center gap-6 text-white">
        <div className="flex items-center w-[96px]">
          <span className=" font-normal text-[15px] leading-[18px]">MY EXERCISE</span>
        </div>
        <span className="text-[22px] font-normal">2021.05.21</span>
      </div>

      
        <div className="grid grid-cols-2 gap-y-2 gap-x-8 max-h-64 overflow-y-scroll pr-6 mt-4 custom-ex-scroll">
          {exercises.map((exercise) => (
            <ExerciseItem
              key={exercise.id}
              exercise={exercise}
            />
          ))}
        </div>
    </div>
  );
};

export default ExerciseTab;

