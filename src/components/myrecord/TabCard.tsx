import React from 'react';
import Image from 'next/image';
import { TabCardProps } from '@/types/myrecord';

const TabCard: React.FC<TabCardProps> = ({ title, backgroundImage,description }) => {
  return (
    <div
      className={`relative w-[288px] h-[288px] cursor-pointer  `}
    >
      <div className="absolute inset-0 bg-[#FFCC21] p-6">
        <div className="relative w-full h-full bg-[#414141] overflow-hidden">
          <Image
            src={backgroundImage}
            alt={title}
            fill
            className="object-cover opacity-30 filter grayscale"
          />
          
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-4">
            <h3
              className="text-[#FFCC21] z-10 font-normal text-[25px] leading-[30px] text-center"
            >
              {title}
            </h3>
            <div className="w-[160px] h-6 bg-[#FF963C] z-10" >
              <span
                className="block w-full h-full flex-center bg-[#FF963C] text-center font-light text-[14px] leading-[20px]"
              >
                {description}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TabCard;

