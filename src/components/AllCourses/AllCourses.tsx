"use client";
import { useState } from "react";
import { Course } from "@/constans/interfaces";
import coursesPosts from "../Info/Courses";
import CoursesCard from "./CoursesCard";
import search1 from "@/assets/images/search-1.svg";
import Icon from "@/assets/images/Icon.svg";
import Icon1 from "@/assets/images/Icon-1.svg";
import PaginationComponent from "../PaginationComponent/PaginationComponent";
import { useDispatch, useSelector } from "react-redux";
import { setCurrentPage } from "@/redux/slices/courseSlice";
import Link from "next/link";

export type State = {
  courses: {
    courses: Array<Course>;
    currentPage: number;
  };
};
const AllCourses = () => {
  const [search, setSearch] = useState("");
  const courses = useSelector((state: State) => state.courses.courses);
  const currentPage = useSelector((state: State) => state.courses.currentPage);

  const dispatch = useDispatch();

  const postsPerPage = 6;

  const filteredCourses = courses.filter((course) =>
    course.title.toLowerCase().includes(search.toLowerCase())
  );

  const totalPages = Math.ceil(filteredCourses.length / postsPerPage);

  const indexOfLastCourse = currentPage * postsPerPage;
  const indexOfFirstCourse = indexOfLastCourse - postsPerPage;
  const currentCourses = filteredCourses.slice(
    indexOfFirstCourse,
    indexOfLastCourse
  );

  return (
    <div className="featured-courses my-16 w-screen">
      <div className="flex items-center justify-between max-sm:flex-col max-sm:items-start">
        <h1 className="font-exo text-3xl font-semibold text-black">
          All Courses
        </h1>
        <form className="flex items-center gap-5 justify-start py-8 w-full max-w-sm">
          <div className="relative w-full">
            <input
              type="search"
              placeholder="Search"
              onChange={(e) => {
                setSearch(e.target.value);
                dispatch(setCurrentPage(1));
              }}
              className="outline-none border-b-2 pb-1 w-full placeholder:text-gray-400 pr-8"
            />
            <img
              src={search1.src}
              alt="search"
              className="absolute right-0 top-1/2 -translate-y-1/2 w-5 h-5 cursor-pointer"
            />
          </div>
          <img src={Icon.src} alt="" />
          <img src={Icon1.src} alt="" />
        </form>
      </div>

      <div className="featured-cards flex flex-wrap justify-between mt-12 gap-9 max-lg:justify-center">
        {currentCourses.length > 0 ? (
          currentCourses.map((course) => (
            <Link key={course.id} href={`courses/${course.id}`}>
              <CoursesCard
                id={course.id}
                courseImage={course.image}
                scope={course.scope}
                title={course.title}
                by={course.by}
                weeks={course.weeks}
                students={course.students}
                levels={course.levels}
                lessons={course.lessons}
                salary={course.salary}
              />
            </Link>
          ))
        ) : (
          <p className="text-gray-500">No courses found.</p>
        )}
      </div>

      <div className="flex w-full justify-center mt-10">
        <PaginationComponent
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={(page) => dispatch(setCurrentPage(page))}
        />
      </div>
    </div>
  );
};

export default AllCourses;
