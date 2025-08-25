"use client";
import React, { useState } from "react";
import Overview from "./Overview";
import Curriculum from "./Curriculum";
import Instructor from "./Instructor";
import FAQs from "./FAQs";
import Reviews from "./Reviews";

const CourseDetails = () => {
  const [step, setStep] = useState(0);
  const btns = ["Overview", "Curriculum", "Instructor", "FAQs", "Reviews"];
  return (
    <div className="pt-[54px] px-[70px] pb-[70px] max-md:px-[20px] lg:max-w-[72%] max-md:min-w-full">
      <div
        className={`overflow-x-auto max:md:w-full rounded-[20px] border-2 border-LightBorder`}
      >
        <div className="flex flex-wrap">
          {btns.map((el, i) => {
            return (
              <button
                key={i}
                className={`
                ${
                  step === i
                    ? "text-primary bg-whiteGrey font-medium"
                    : "text-black"
                } flex-1 min-w-[120px] h-[64px] whitespace-nowrap font-semibold text-xl border-LightBorder border-1 cursor-pointer`}
                onClick={() => setStep(i)}
              >
                {el}
              </button>
            );
          })}
        </div>
        <div className="bg-whiteGrey w-full">
          {step === 0 && <Overview />}
          {step === 1 && <Curriculum />}
          {step === 2 && <Instructor />}
          {step === 3 && <FAQs step={step}/>}
          {step === 4 && <Reviews />}
        </div>
      </div>
    </div>
  );
};

export default CourseDetails;
