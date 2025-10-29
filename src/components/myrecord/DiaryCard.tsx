import React from 'react';
import { DiaryEntry } from '@/types/myrecord';

interface DiaryCardProps {
  diary: DiaryEntry;
}

const DiaryCard: React.FC<DiaryCardProps> = ({ diary }) => {
  return (
    <div className="w-full h-[231px] bg-white border-2 border-[#707070] p-4 flex flex-col">
      <div className="mb-2">
        <p className="text-[#414141] text-[18px] font-normal leading-[26px]">
          {diary.date}
        </p>
        <p className="text-[#414141] text-[18px] font-normal leading-[26px]">
          {diary.time}
        </p>
      </div>
      <p className="text-[#414141] text-[12px] font-light leading-[17px] flex-1 overflow-hidden">
        {diary.content}
      </p>
    </div>
  );
};

export default DiaryCard;

