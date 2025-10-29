"use client";

import BodyRecordTab from "@/components/myrecord/BodyRecordTab";
import DiaryTab from "@/components/myrecord/DiaryTab";
import ExerciseTab from "@/components/myrecord/ExerciseTab";
import TabCard from "@/components/myrecord/TabCard";
import { diaryData } from "@/data/myrecord/diaryData";
import { exerciseData } from "@/data/myrecord/exerciseData";
import { TabType } from "@/types/myrecord";

export default function MyRecordPage() {

  const tabs = [
    {
      id: "body-record" as TabType,
      title: "BODY RECORD",
      backgroundImage: "/images/MyRecommend-1.webp",
      description: "自分のカラダの記録",
    },
    {
      id: "my-exercise" as TabType,
      title: "MY EXERCISE",
      backgroundImage: "/images/MyRecommend-2.webp",
      description: "自分の運動の記録",
    },
    {
      id: "my-diary" as TabType,
      title: "MY DIARY",
      backgroundImage: "/images/MyRecommend-3.webp",
      description: "自分の日記",
    },
  ];

  return (
    <div className="bg-[#FFFFFF] min-h-[calc(100vh-64px)] flex flex-col">
      <main className="flex-1">
        <section className=" bg-[#FFFFFF] py-14">
          <div className="max-w-[1280px] mx-auto flex flex-col gap-14">
            <div className="flex justify-between gap-12 w-full">
              {tabs.map((tab) => (
                <TabCard
                  key={tab.id}
                  title={tab.title}
                  backgroundImage={tab.backgroundImage}
                  description={tab.description}
                />
              ))}
            </div>

            <BodyRecordTab />
            
            <ExerciseTab exercises={exerciseData} />
            
            <DiaryTab diaries={diaryData} />
          </div>
        </section>
      </main>
    </div>
  );
}
