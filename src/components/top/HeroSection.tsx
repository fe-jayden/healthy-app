import React from 'react';
import Image from 'next/image';
import { Achievement } from '@/types/top';
import { bodyRecordChartData } from '@/data/top/chartData';
import RecordChart from '../common/RecordChart';

interface HeroSectionProps {
  achievement: Achievement;
}

const HeroSection: React.FC<HeroSectionProps> = ({ achievement }) => {
  return (
    <section className="relative w-full overflow-hidden">
      <div className="max-w-[1280px] mx-auto">
        <div className="grid grid-cols-2 gap-0">
          <div className="relative h-[316px] flex-center overflow-hidden">
            <Image
              src="/images/d01.webp"
              alt="Achievement visual"
              fill
              className="object-cover z-0"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#FFCC21]/40 via-[#FF963C]/35 to-transparent z-10" />
            <div className="absolute inset-0 flex-center flex-col z-20 ">
              <div className="relative flex-center w-[181px] h-[181px]">
                <svg
                  width="181"
                  height="181"
                  viewBox="0 0 181 181"
                  className="absolute top-0 left-0"
                  style={{ zIndex: 1 }}
                >
                  <circle
                    cx="90.5"
                    cy="90.5"
                    r="81"
                    fill="none"
                    stroke="rgba(255,255,255,0.3)"
                    strokeWidth="3"
                  />
                  <circle
                    cx="90.5"
                    cy="90.5"
                    r="81"
                    fill="none"
                    stroke="#fff"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeDasharray={2 * Math.PI * 81}
                    strokeDashoffset={
                      2 * Math.PI * 81 * (1 - achievement.percentage / 100)
                    }
                    style={{
                      transition: 'stroke-dashoffset 1.2s cubic-bezier(0.5,1,0.89,1)'
                    }}
                    transform="rotate(-90 90.5 90.5)"
                  />
                </svg>
                <div className="absolute inset-0 flex-center text-white z-10 gap-1.5">
                  <div className="text-[18px] leading-[22px] font-normal">{achievement.date}</div>
                  <div className=" text-[25px] leading-[44px] font-normal">
                    <span>{achievement.percentage}</span>
                    <span>%</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="relative flex-center flex-col h-[316px] ">
          <RecordChart data={bodyRecordChartData} />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;

