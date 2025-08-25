import BreakCrumb from "@/components/BreakCrumb/BreakCrumb";
import ContactInfo from "@/components/ContactUs/ContactInfo";
import ContactUs from "@/components/ContactUs/ContactUs";
import Footer from "@/components/Footer/Footer";
import NavBar from "@/components/NavBar/NavBar";
import React from "react";

const ContactPage = () => {
  return (
    <>
      <div className="header fixed top-0 w-full z-50">
        <NavBar/>
        <BreakCrumb
          breakLinks={[
            { title: "Homepage", href: "home" },
            { title: "Contact", href: "contact" },
          ]}
        />
      </div>
      <ContactInfo />
      <ContactUs />
      <Footer />
    </>
  );
};

export default ContactPage;
