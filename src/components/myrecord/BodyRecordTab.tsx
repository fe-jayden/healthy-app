"use client";

import RecordChart from "@/components/common/RecordChart";
import {
  dayChartData,
  monthChartData,
  weekChartData,
  yearChartData,
} from "@/data/top/chartData";
import { FilterPeriod } from "@/types/myrecord";
import React, { useState } from "react";

const BodyRecordTab: React.FC = () => {
  const [activePeriod, setActivePeriod] = useState<FilterPeriod>("day");

  const filterButtons: { label: string; value: FilterPeriod }[] = [
    { label: "日", value: "day" },
    { label: "週", value: "week" },
    { label: "月", value: "month" },
    { label: "年", value: "year" },
  ];

  const chartDataMap: Record<FilterPeriod, typeof dayChartData> = {
    day: dayChartData,
    week: weekChartData,
    month: monthChartData,
    year: yearChartData,
  };

  const chartData = chartDataMap[activePeriod] || monthChartData;

  return (
    <div className="w-full p-6 bg-[#414141]">
      <div className="">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2 w-[96px]">
            <span className="text-white text-[15px] font-light">
              BODY RECORD
            </span>
          </div>
          <span className="text-white text-[22px] font-normal">2021.05.21</span>
        </div>
      </div>

      <RecordChart data={chartData} />

      <div className="flex gap-4">
        {filterButtons.map((button) => (
          <button
            key={button.value}
            onClick={() => setActivePeriod(button.value)}
            className={`w-[56px] h-[24px] cursor-pointer rounded-full text-[15px] font-light transition-all ${
              activePeriod === button.value
                ? "bg-[#FFCC21] text-white"
                : "bg-white text-[#FFCC21] hover:bg-[#FFCC21] hover:text-white"
            }`}
          >
            {button.label}
          </button>
        ))}
      </div>
    </div>
  );
};

export default BodyRecordTab;
