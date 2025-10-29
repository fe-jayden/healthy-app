'use client';

import React from 'react';
import RecommendationCard from './RecommendationCard';
import Button from '@/components/common/Button';
import { Recommendation } from '@/types/top';

interface RecommendationSectionProps {
  recommendations: Recommendation[];
}

const RecommendationSection: React.FC<RecommendationSectionProps> = ({ 
  recommendations
}) => {
  return (
    <section className="max-w-[1280px] mx-auto px-4 py-14">
      <h2 className="text-[22px] leading-[27px] font-normal text-[#414141] mb-6">
        健康管理の推奨
      </h2>
      <div className="grid grid-cols-4 gap-2">
        {recommendations.map((recommendation) => (
          <RecommendationCard 
            key={recommendation.id} 
            recommendation={recommendation} 
          />
        ))}
      </div>
      <div className="flex justify-center mt-7">
        <Button>
          コラムをもっと見る
        </Button>
      </div>
    </section>
  );
};

export default RecommendationSection;

