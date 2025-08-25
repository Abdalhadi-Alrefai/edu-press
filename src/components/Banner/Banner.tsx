import React from "react";
import "./BannerStyle.css";
import Link from "next/link";
import Button from "../elements/Button/Button";


const Banner = () => {
  return (
    <section className="banner w-11/12 h-80 my-16 mx-auto bg-cover rounded-3xl relative max-md:w-full max-md:rounded-none">
        <div className="banner-text absolute left-12 top-1/2 -translate-y-1/2 max-w-md max-md:min-w-80 max-md:left-1/2 max-md:-translate-x-1/2 max-md:text-center">
          <p className="top-heading font-exo font-semibold text-gray uppercase pb-3">
            get more power form
          </p>
          <h1 className="text-3xl text-black font-semibold pb-3">
            Learn Press Add-Ons
          </h1>
          <p className="desc text-lg text-gray leading-7">
            The next level of LearnPress - LMS WordPress Plugin. More Powerful,
            Flexible and Magical Inside.
          </p>
          <Link href='/Courses'>
            <Button buttonText={"Explore Course"} className="" />
          </Link>
        </div>
    </section>
  );
};

export default Banner;