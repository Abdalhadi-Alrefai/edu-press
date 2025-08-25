"use client";
import { useSelector } from "react-redux";
import Button from "../elements/Button/Button";
import Heading from "../elements/Heading/Heading";
import FeaturedCard from "./FeaturedCard";
import { State } from "../AllCourses/AllCourses";

interface FeaturedProps {
  limit?: number;
}

const Featured = ({ limit }: FeaturedProps) => {
  const courses = useSelector((state: State) => state.courses.courses);

  const displayedCourses = limit ? courses.slice(0, limit) : courses;

  return (
    <div className="featured-courses my-16">
      <Heading
        title={"Featured Courses"}
        desc={"Explore our Popular Courses"}
        buttonText={"All Courses"}
        buttonTo={"courses"}
      />

      <div className="featured-cards flex flex-wrap justify-between mt-12 gap-9 max-lg:justify-center">
        {displayedCourses.map((course, index) => {
          const formattedScope = course.scope
            .replace(/_/g, " ")
            .replace(/\b\w/g, (char) => char.toUpperCase());

          return (
            <FeaturedCard
              key={course.id}
              courseImage={course.image}
              scope={formattedScope}
              title={course.title}
              by={course.by}
              weeks={course.weeks}
              students={course.students}
              levels={course.levels}
              lessons={course.lessons}
              salary={course.salary}
            />
          );
        })}
      </div>

      <div className="w-full">
        <Button className={"sec-button mx-auto my-5"} buttonText={"All Courses"} />
      </div>
    </div>
  );
};

export default Featured;
