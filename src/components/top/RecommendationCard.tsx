import React from 'react';
import Image from 'next/image';
import { Recommendation } from '@/types/top';

interface RecommendationCardProps {
  recommendation: Recommendation;
}

const RecommendationCard: React.FC<RecommendationCardProps> = ({ recommendation }) => {
  return (
    <div className="group cursor-pointer">
      <div className="relative aspect-square overflow-hidden mb-2">
        <Image
          src={recommendation.imagePath}
          alt={recommendation.title}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>
      <div className="text-[15px] leading-[22px] font-light text-[#414141]">
        <p className="mb-1">{recommendation.subtitle}</p>
        <p className="text-[12px] leading-[17px]">{recommendation.title}</p>
        <p className="text-[10px] leading-[14px] mt-1 text-[#777777]">
          {recommendation.date} {recommendation.time}
        </p>
      </div>
    </div>
  );
};

export default RecommendationCard;

