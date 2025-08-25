import React from "react";
import Frame from "@/assets/images/Frame.png";
import lessonIcon from "@/assets/images/lesson-icon.png";
import studentIcon from "@/assets/images/student-icon.png";
import { FaFacebookF, FaPinterestP, FaYoutube } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { AiFillInstagram } from "react-icons/ai";

const Instructor = () => {
  return (
    <div className="p-[30px] flex flex-col gap-5">
      <div className="flex gap-6 max-md:flex-col">
        <div className="">
          <img src={Frame.src} alt="Frame" />
        </div>
        <div className="flex gap-3 flex-col">
          <h1 className="text-xl font-semibold">ThimPress</h1>
          <p className="text-lg text-gray font-normal">
            LearnPress is a comprehensive WordPress LMS Plugin for WordPress.
            This is one of the best WordPress LMS Plugins which can be used to
            easily create & sell courses online.
          </p>
          <div className="flex flex-col text-base text-gray">
            <div className="flex items-center gap-2 ">
              <img src={studentIcon.src} alt="" />
              <span>156 Students</span>
            </div>
            <div className="flex items-center gap-2 ">
              <img src={lessonIcon.src} alt="" />
              <span>20 Lessons</span>
            </div>
          </div>
        </div>
      </div>
      <div className="text-lg text-gray font-normal flex flex-col gap-5">
        <p>
          {" "}
          LearnPress is a comprehensive WordPress LMS Plugin for WordPress. This
          is one of the best WordPress LMS Plugins which can be used to easily
          create & sell courses online.
        </p>
        <div className="flex gap-3 items-center">
          <h2>Follow:</h2>
          <ul className="list-none flex gap-3">
            <li>
              <a href="#" className="text-gray text-xl hover:text-primary">
                <FaFacebookF />{" "}
              </a>
            </li>
            <li>
              <a href="#" className="text-primary text-xl hover:text-primary">
                <FaPinterestP />
              </a>
            </li>
            <li>
              <a href="#" className="text-gray text-xl hover:text-primary">
                <FaXTwitter />
              </a>
            </li>
            <li>
              <a href="#" className="text-gray text-xl hover:text-primary">
                <AiFillInstagram />
              </a>
            </li>
            <li>
              <a href="#" className="text-gray text-xl hover:text-primary">
                <FaYoutube />
              </a>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Instructor;
