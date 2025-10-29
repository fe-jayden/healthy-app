'use client';

import React, { useState } from 'react';
import DiaryCard from './DiaryCard';
import { DiaryEntry } from '@/types/myrecord';
import Button from '../common/Button';

interface DiaryTabProps {
  diaries: DiaryEntry[];
}

const LOAD_COUNT = 8;

const DiaryTab: React.FC<DiaryTabProps> = ({ diaries }) => {
  const [visibleCount, setVisibleCount] = useState(LOAD_COUNT);

  const handleLoadMore = () => {
    setVisibleCount((prev) => prev + LOAD_COUNT);
  };

  return (
    <div className="w-full bg-white">
      <div className="bg-white">
        <div className="flex items-center gap-2">
          <span className="text-[#414141] text-[22px] font-normal leading-[27px]">
            MY DIARY
          </span>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-3 py-4">
        {diaries.slice(0, visibleCount).map((diary) => (
          <DiaryCard key={diary.id} diary={diary} />
        ))}
      </div>
 
        <div className="flex justify-center mt-6 mb-8">
          <Button
            onClick={handleLoadMore}
            variant="primary"
            disabled={visibleCount >= diaries.length}
          >
            自分の日記をもっと見る
          </Button>
        </div>
      
    </div>
  );
};

export default DiaryTab;
