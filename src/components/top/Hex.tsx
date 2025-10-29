import React from 'react';
import Image from 'next/image';

interface ComponentHexProps {
  record: {
    type: string;
    iconPath?: string;
  };
}

const LABELS: Record<string, string> = {
  MORNING: 'Morning',
  LUNCH: 'Lunch',
  DINNER: 'Dinner',
  SNACK: 'Snack',
};

function getHexClipPath() {
  return "polygon(50% 4%, 96.7% 27%, 96.7% 73%, 50% 96%, 3.3% 73%, 3.3% 27%)";
}

const HexCard: React.FC<ComponentHexProps> = ({ record }) => {
  const bgClass = 'bg-gradient-to-br from-[#FFCC21] to-[#FF963C]'
  const label = LABELS[record.type] || record.type;
  const iconPath = record.iconPath || '/icons/icon_knife.svg';

  return (
    <div className="flex flex-col items-center">
      <div className="relative w-[116px] h-[134px] flex-center">
        <div
          className={`absolute top-0 left-0 w-full h-full shadow-[0_4px_16px_rgba(255,150,60,0.12)] ${bgClass}`}
          style={{
            WebkitClipPath: getHexClipPath(),
            clipPath: getHexClipPath(),
            zIndex: 1,
          }}
        />
        <div className="absolute left-1/2 top-[38%] -translate-x-1/2 -translate-y-1/2 flex flex-col items-center z-10">
          <Image src={iconPath} alt="Fork & Knife" width={40} height={40} />
        </div>
        <div className="absolute left-1/2 bottom-[30px] -translate-x-1/2 z-10">
          <span className="text-white text-[20px] leading-6 font-normal">
            {label}
          </span>
        </div>
      </div>
    </div>
  );
};

export default HexCard;
