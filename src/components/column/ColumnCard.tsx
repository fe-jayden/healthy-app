import React from 'react';
import Image from 'next/image';
import { ColumnCardProps } from '@/types/column';

const ColumnCard: React.FC<ColumnCardProps> = ({ article }) => {
  return (
    <div className="w-full cursor-pointer group">
      <div className="relative w-full aspect-square mb-2 overflow-hidden">
        <Image
          src={article.imagePath}
          alt={article.title}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-110"
        />
        <div className="absolute bottom-0 left-0 bg-[#FFCC21] px-3 py-1">
          <span className="text-white text-[15px] font-normal">
            {article.date} {article.time}
          </span>
        </div>
      </div>

      <h3 className="text-[#414141] text-[15px] font-light leading-[22px] mb-1">
        {article.title}
      </h3>

      <div className="flex gap-2 flex-wrap">
        {article.tags.map((tag, index) => (
          <span key={index} className="text-[#FF963C] text-[12px] font-light">
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
};

export default ColumnCard;

