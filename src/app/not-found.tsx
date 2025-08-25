import React from "react";
import BreakCrumb from "../components/BreakCrumb/BreakCrumb";
import NavBar from "../components/NavBar/NavBar";
import backgroundError from "../assets/images/BgError.png";
import Footer from "../components/Footer/Footer";
const NotFound = () => {
  return (
    <>
      <div className="header fixed top-0 w-full z-50">
        <NavBar />
        <BreakCrumb breakLinks={[{ title: "ErrorPage", href: "home" }]} />
      </div>
      <div className=" mt-52 mx-auto w-4/5">
        <h1 className="text-4xl font-exo">Error</h1>
        <img src={backgroundError.src} alt="" className="w-2/3" />
          </div>
          <Footer />
    </>
  );
};

export default NotFound;
