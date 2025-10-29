import React from 'react';
import { Exercise } from '@/types/myrecord';

interface ExerciseItemProps {
  exercise: Exercise;
}

const ExerciseItem: React.FC<ExerciseItemProps> = ({ exercise }) => {
  return (
    <div className="flex items-center justify-between px-0 py-1 border-b border-[#777777]">
      <div className="flex flex-col justify-center">
        <div className="flex items-center gap-2">
          <span className="block w-2 h-2 bg-white rounded-full"></span>
          <span className="text-white text-[15px] font-light leading-[22px]">
            {exercise.name}
          </span>
        </div>
        <span className="text-[#FFCC21] text-[15px] font-normal mt-[-2px] pl-4 leading-[18px]">
          {exercise.calories}
        </span>
      </div>
      <span className="text-[#FFCC21] text-[18px] font-normal leading-[22px]">
        {exercise.duration}
      </span>
    </div>
  );
};

export default ExerciseItem;

