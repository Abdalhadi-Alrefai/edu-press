"use client";
import { useParams } from "next/navigation";
import React from "react";
import { useSelector } from "react-redux";
import { State } from "../AllCourses/AllCourses";
import Button from "../elements/Button/Button";
import lessonIcon from "@/assets/images/lesson-icon.png";
import levelsIcon from "@/assets/images/levels-icon.png";
import studentIcon from "@/assets/images/student-icon.png";
import timeIcon from "@/assets/images/time-icon.png";
import quizeIcon from "@/assets/images/quize-icon.png";

const CourseHeader = () => {
  const { courseId } = useParams();
  const courses = useSelector((state: State) => state.courses.courses);

  const course = courses.find((c) => c.id === Number(courseId));

  if (!course) {
    return <p className="text-center mt-10 text-gray-500">Course not found.</p>;
  }
  const feedCourse = [
    {
      icon: timeIcon.src,
      title: "Weeks",
      value: course?.weeks,
    },
    {
      icon: studentIcon.src,
      title: "Students",
      value: course?.students,
    },
    {
      icon: levelsIcon.src,
      value: course?.levels,
    },
    {
      icon: lessonIcon.src,
      title: "Lessons",
      value: course?.lessons,
    },
    {
      icon: quizeIcon.src,
      title: "Quizzes",
      value: course?.quizzes,
    },
  ];

  return (
    <div>
      <div className="cont mt-35 w-full">
        <div className="bg-black text-white px-[70px] py-[50px] mx-auto flex gap-8 max-md:px-5 items-center justify-center flex-col relative">
          <div className="flex flex-col gap-5 w-full">
            <span className="flex gap-5 items-center">
              <h3 className="bg-gray py-2 px-3 rounded-lg text-base font-medium">
                {course.scope}
              </h3>
              <span>
                <span className="text-gray">by</span> {course.by}
              </span>
            </span>
            <h1 className="text-4xl font-semibold mb-5">{course.title}</h1>
            <div className="flex gap-6 items-center flex-wrap">
              {feedCourse.map((feed, index) => {
                return (
                  <div key={index} className="flex items-center gap-1">
                    <img
                      src={feed.icon}
                      alt={feed.title}
                    />
                    <p className="text-base font-normal text-darkGray flex gap-1"><span>{feed.value}</span>{feed.title}</p>
                  </div>
                );
              })}
            </div>
          </div>
          <div className="bg-white text-black max-lg:min-w-full rounded-2xl lg:absolute right-20 top-[50px] border-LightBorder border-2 w-fit ">
            <img
              src={course.image.src}
              alt={course.title}
              className="w-[358px] max-lg:min-w-full rounded-t-2xl object-cover"
            />
            <div className="flex gap-8 items-center justify-center my-[40px] max-sm:my-[25px]">
              <h1 className="flex gap-2">
                <del className="text-base font-normal text-gray">
                  {course.salary}$
                </del>
                <p className="text-red font-semibold text-xl">
                  {course.discount}$
                </p>
              </h1>
              <Button buttonText="Start Now" className="" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseHeader;
