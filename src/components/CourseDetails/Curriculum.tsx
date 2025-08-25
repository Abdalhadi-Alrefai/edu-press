"use client";
import React, { useState } from "react";
import AccordionLayout from "../elements/AccordionLayout/AccordionLayout";
import AccordionTable from "../elements/AccordionLayout/AccordionTable";

const Curriculum = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const sections = [
    {
      title: "Lessons with video content",
      Lessons: [
        "Lessons with video content",
        "Lessons with video content",
        "Lessons with video content",
      ],
      LessonsTime: ["12:30", "10:05", "2:25"],
    },
    {
      title: "Lessons with video content",
      Lessons: [
        "Lessons with video content",
        "Lessons with video content",
        "Lessons with video content",
      ],
      LessonsTime: ["12:30", "10:05", "2:25"],
    },
    {
      title: "Lessons with video content",
      Lessons: [
        "Lessons with video content",
        "Lessons with video content",
        "Lessons with video content",
        "Lessons with video content",
        "Lessons with video content",
      ],
      LessonsTime: ["12:30", "10:05", "2:25", "10:05", "12:30"],
    },
    {
      title: "Lessons with video content",
      Lessons: [
        "Lessons with video content",
        "Lessons with video content",
        "Lessons with video content",
        "Lessons with video content",
        "Lessons with video content",
      ],
      LessonsTime: ["12:30", "10:05", "2:25", "10:05", "12:30"],
    },
    {
      title: "Lessons with video content",
      Lessons: [
        "Lessons with video content",
        "Lessons with video content",
        "Lessons with video content",
      ],
      LessonsTime: ["12:30", "10:05", "2:25"],
    },
  ];

  const calculateTotalTime = (times: string[]) => {
    let totalMinutes = 0;

    times.forEach((time) => {
      const [min, sec] = time.split(":").map(Number);
      totalMinutes += min;
      if (sec >= 30) totalMinutes += 1;
    });

    return totalMinutes;
  };
  return (
    <div className="p-[30px]">
      <h2 className="text-lg">
        LearnPress is a comprehensive WordPress LMS Plugin for WordPress. This
        is one of the best WordPress LMS Plugins which can be used to easily
        create & sell courses online.
      </h2>

      <div className="my-2 flex flex-col gap-2">
        {sections.map(({ title, Lessons, LessonsTime }, index) => {
          const lessonsCount = Lessons.length;
          const totalTime = calculateTotalTime(LessonsTime);
          return (
            <AccordionLayout
              key={index}
              title={title}
              count={lessonsCount}
              time={totalTime}
              expanded={openIndex === index}
              onChange={() => setOpenIndex(openIndex === index ? null : index)}
            >
              <AccordionTable Lessons={Lessons} LessonsTime={LessonsTime} />
            </AccordionLayout>
          );
        })}
      </div>
    </div>
  );
};

export default Curriculum;
