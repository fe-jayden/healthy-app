import React from 'react';
import { CategoryTabProps } from '@/types/column';

const CategoryTab: React.FC<CategoryTabProps> = ({ label, subtitle, isActive, onClick }) => {
  return (
    <div
      onClick={onClick}
      className={`relative w-[216px] h-[144px] flex flex-col items-center justify-center cursor-pointer transition-all bg-[#2E2E2E] hover:opacity-90 ${
        isActive ? 'opacity-90' : ''
      }`}
    >
      <h3 className="text-[#FFCC21] text-[22px] text-center font-normal tracking-[2.2px] leading-[26px]">
        {label}
      </h3>
      <div className="w-[56px] h-px bg-white mx-auto my-2"></div>
      <p className="text-white text-[18px] font-light leading-[26px]">
        {subtitle}
      </p>
    </div>
  );
};

export default CategoryTab;

