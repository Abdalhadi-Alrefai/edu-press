import React from "react";
import Button from "../elements/Button/Button";

const LeaveComment = () => {
  return (
    <div>
      <div className="px-[70px] lg:max-w-[72%] max-md:w-full pb-[70px] max-md:px-5">
        <h1 className="text-xl font-semibold mb-3">Leave a comment</h1>
        <p className="text-lg font-normal text-gray mb-7">
          Your email address will not be published. Required fields are marked *
        </p>
        <form action="">
          <div className="flex gap-5 pb-5 max-sm:flex-col">
            <input
              type="text"
              placeholder="Name*"
              className="w-full h-[48px] border-darkGray border-1 rounded-lg pl-4 focus:outline-none"
            />
            <input
              type="email"
              placeholder="Email*"
              className="w-full h-[48px] border-darkGray border-1 rounded-lg pl-4 focus:outline-none"
            />
          </div>
          <textarea
            placeholder="Comment"
            className="pl-4 pt-2 border-darkGray border-1 rounded-lg w-full focus:outline-none"
          ></textarea>
          <div className="flex items-center gap-[7.5px] py-5">
            <input type="checkbox" />
            <p>
              Save my name, email in this brower for the next time I comment
            </p>
          </div>
        </form>
        <Button buttonText="Posts comment" className="" />
      </div>
    </div>
  );
};

export default LeaveComment;
