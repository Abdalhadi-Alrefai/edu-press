import React from "react";
import vector from "@/assets/images/FAQsVector.png";
import NavBar from "@/components/NavBar/NavBar";
import BreakCrumb from "@/components/BreakCrumb/BreakCrumb";
import FAQs from "@/components/CourseDetails/FAQs";
import Footer from "@/components/Footer/Footer";

const FAQsPage = () => {
  return (
    <>
      <div className="header fixed top-0 w-full z-50">
        <NavBar />
        <BreakCrumb
          breakLinks={[
            { title: "Homepage", href: "home" },
            { title: "FAQs", href: "faqs" },
          ]}
        />
      </div>
      <div className="cont w-11/12 mt-33 mx-auto py-10 flex max-md:flex-col gap-7">
        <div className="bg-whiteGrey rounded-lg">
          <FAQs step={3} />
        </div>
        <div className="w-11/12 mt-12 mx-auto flex justify-center items-center">
          <img src={vector.src} alt="" className="w-1/2 max-sm:w-full" />
        </div>
      </div>
      <Footer />
    </>
  );
};
// 
export default FAQsPage;
