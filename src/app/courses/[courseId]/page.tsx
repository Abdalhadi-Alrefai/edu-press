"use client";
import { State } from "@/components/AllCourses/AllCourses";
import BreakCrumb from "@/components/BreakCrumb/BreakCrumb";
import CourseDetails from "@/components/CourseDetails/CourseDetails";
import CourseHeader from "@/components/CourseHeader/CourseHeader";
import Footer from "@/components/Footer/Footer";
import LeaveComment from "@/components/LeaveComment/LeaveComment";
import NavBar from "@/components/NavBar/NavBar";
import { useParams } from "next/navigation";
import React from "react";
import { useSelector } from "react-redux";

interface showCourseProps {
  params: { courseId: string };
}
const showCourse = ({ params }: showCourseProps) => {
  const { courseId } = useParams();
  const courses = useSelector((state: State) => state.courses.courses);

  const course = courses.find((c) => c.id === Number(courseId));

  if (!course) {
    return <p className="text-center mt-10 text-gray-500">Course not found.</p>;
  }

  return (
    <>
      <div className="header fixed top-0 w-full z-50">
        <NavBar />
        <BreakCrumb
          breakLinks={[
            { title: "Homepage", href: "" },
            { title: "Courses", href: "courses" },
            { title: course.title, href: `courses/${course.id}` }
          ]}
        />
      </div>
      <CourseHeader />
      <CourseDetails />
      <LeaveComment />
    <Footer />
    </>
  );
};

export default showCourse;
