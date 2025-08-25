import React, { useState } from "react";
import { CiStar } from "react-icons/ci";
import { FaRegStar, FaStar } from "react-icons/fa";
import profile from "@/assets/images/profile.png";
import { BsReply } from "react-icons/bs";
import PaginationComponent from "../PaginationComponent/PaginationComponent";

const Reviews = () => {
  const totalRating = 4.0;
  const totalRatingsCount = 146_951;

  const ratingsData = [
    { stars: 5, percentage: 90 },
    { stars: 4, percentage: 5 },
    { stars: 3, percentage: 2 },
    { stars: 2, percentage: 2 },
    { stars: 1, percentage: 1 },
  ];

  const users = Array.from({ length: 8 }).map((_, idx) => ({
    img: profile.src,
    title: `Laura Hipster ${idx + 1}`,
    description:
      "Quisque nec non amet quis. Varius tellus justo odio parturient mauris curabitur lorem in. Pulvinar sit ultrices mi ut eleifend luctus ut. Id sed faucibus bibendum augue id cras purus. At eget euismod cursus non. Molestie dignissim sed volutpat feugiat vel.",
    date: "October 03, 2022",
  }));

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const usersPerPage = 3;
  const totalPages = Math.ceil(users.length / usersPerPage);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  const startIdx = (currentPage - 1) * usersPerPage;
  const endIdx = startIdx + usersPerPage;
  const currentUsers = users.slice(startIdx, endIdx);

  return (
    <div className="p-[30px] rounded-lg shadow-md ">
      <div className="mb-5">
        <h2 className="text-xl font-semibold mb-5">Comments</h2>
        <div className="flex items-center gap-4">
          <p className="text-3xl font-bold">{totalRating.toFixed(1)}</p>
          <div className="flex flex-col gap-1">
            <div className="flex gap-1 text-orange">
              {Array.from({ length: 5 }).map((_, i) => (
                <i key={i}>
                  {i < Math.floor(totalRating) ? (
                    <FaStar size={24} />
                  ) : (
                    <FaRegStar size={24} />
                  )}
                </i>
              ))}
            </div>
            <p className="text-base text-gray">
              based on {totalRatingsCount.toLocaleString()} ratings
            </p>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-5">
        {ratingsData.map((rating, index) => (
          <div key={index} className="flex items-center gap-5">
            <div className="flex gap-1 w-[80px] text-orange">
              {Array.from({ length: 5 }).map((_, i) => (
                <i key={i}>
                  {i < rating.stars ? (
                    <FaStar size={12} />
                  ) : (
                    <FaRegStar size={12} />
                  )}
                </i>
              ))}
            </div>

            <span className="w-5 text-left justify-center flex text-lg text-gray">
              {rating.percentage}%
            </span>
            <div className="flex-1 h-3 bg-LightBorder overflow-hidden">
              <div
                className="h-full bg-orange"
                style={{ width: `${rating.percentage}%` }}
              ></div>
            </div>
          </div>
        ))}
      </div>

      {/* users */}
      <div className="pt-[30px]">
        {currentUsers.map((user, i) => (
          <div className="flex gap-5 mb-10" key={i}>
            <div className="min-w-[60px] object-contain">
              <img src={user.img} alt="user" className="" />
            </div>
            <div className="">
              <div className="flex justify-between mb-2 max-md:flex-col">
                <h1 className="text-base font-semibold">{user.title}</h1>
                <p className="text-base text-gray">{user.date}</p>
              </div>
              <p className="text-lg text-gray mb-2">{user.description}</p>
              <p className="flex items-center gap-2 cursor-pointer">
                <BsReply className="text-red" />
                Reply
              </p>
            </div>
          </div>
        ))}
      </div>
      <div className="">
        <PaginationComponent
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={handlePageChange}
        />
      </div>
    </div>
  );
};

export default Reviews;
