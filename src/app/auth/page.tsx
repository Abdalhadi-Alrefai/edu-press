import React from "react";
import NavBar from "@/components/NavBar/NavBar";
import Footer from "@/components/Footer/Footer";
import BreakCrumb from "@/components/BreakCrumb/BreakCrumb";
import Login from "@/components/Login/Login";
import Register from "@/components/Register/Register";

const AuthPage = () => {
  return (
    <>
      <div className="header fixed top-0 w-full z-50">
        <NavBar />
        <BreakCrumb
          breakLinks={[
            { title: "Homepage", href: "" },
            { title: "Login & Register", href: "auth" },
          ]}
        />
      </div>
      <div className="mt-52 w-11/12 mx-auto flex gap-7 mb-16 max-md:flex-col">
        <Login />
        <Register />
      </div>
      <Footer />
    </>
  );
};

export default AuthPage;
