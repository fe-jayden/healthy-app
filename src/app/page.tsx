'use client';
import BodyRecordSection from "@/components/top/BodyRecordSection";
import HeroSection from "@/components/top/HeroSection";
import PhotoGallery from "@/components/top/PhotoGallery";

import { achievementData } from "@/data/top/achievement";
import { mealRecordsData } from "@/data/top/mealRecords";
import { photosData } from "@/data/top/photos";
import { useCallback, useState } from "react";

export default function TopPage() {
  const PAGE_SIZE = 4;
  const INITIAL_SIZE = 8;

  const [visibleCount, setVisibleCount] = useState(INITIAL_SIZE);

  const loadMore = useCallback(() => {
    setVisibleCount((prev) => {
      const nextCount = prev + PAGE_SIZE;
      return nextCount >= photosData.length ? photosData.length : nextCount;
    });
  }, []);

  const isLoadMoreDisabled = visibleCount >= photosData.length;

  return (
    <div className="bg-[#FFFFFF] min-h-[calc(100vh-64px)] flex flex-col">
      <main className="flex-1">
        <HeroSection achievement={achievementData} />
        
        <BodyRecordSection mealRecords={mealRecordsData} />

        <PhotoGallery photos={photosData.slice(0, visibleCount)} onLoadMore={loadMore} isLoadMoreDisabled={isLoadMoreDisabled} />
      </main>
    </div>
  );
}