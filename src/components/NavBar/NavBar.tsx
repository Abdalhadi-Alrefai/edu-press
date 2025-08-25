"use client";
import React, { useEffect, useRef, useState } from "react";
import Logo from "@/assets/images/logo/LOGO.svg";
import Search from "@/assets/images/logo/Search.svg";
import Isolation_Mode from "@/assets/images/logo/Isolation_Mode.svg";
import openSideBar from "@/assets/images/logo/opensidebar.svg";
import closeSideBar from "@/assets/images/logo/closesidebar.svg";
import search from "@/assets/images/logo/search-2.svg";
import Link from "next/link";
import { IoSearch } from "react-icons/io5";
import "@/app/globals.css";
import { usePathname } from "next/navigation";
import { CiSearch } from "react-icons/ci";
import { IoIosArrowDown } from "react-icons/io";

const NavBar = () => {
  const navLinks = [
    {
      link: "",
      content: "Home",
    },
    {
      link: "courses",
      content: "Courses",
    },
    {
      link: "blog",
      content: "Blog",
    },
    {
      link: "page",
      content: "Page",
    },
    {
      link: "premium",
      content: "Premium Theme",
    },
  ];
  const [isOpen, setIsOpen] = useState(false);
  const sideBar = useRef<HTMLUListElement>(null);
  const toggleBtn = useRef<HTMLButtonElement>(null);
  const [isScrolled, setIsScrolled] = useState<boolean>(false);
  const pathname = usePathname();

  // useEffect(() => {
  //   const ClickOut = (event: MouseEvent) => {
  //     if (
  //       sideBar.current &&
  //       !sideBar.current.contains(event.target as Node) &&
  //       toggleBtn.current &&
  //       !toggleBtn.current.contains(event.target as Node)
  //     ) {
  //       setIsOpen(false);
  //     }
  //   };

  //   document.addEventListener("mousedown", ClickOut);
  //   return () => document.removeEventListener("mousedown", ClickOut);
  // }, []);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`w-full h-20 flex justify-between items-center fixed z-50 py-0 bg-white transition-all duration-500 ease-in-out ${
        isScrolled ? "shadow-mainNav" : ""
      }`}
    >
      <div className="logo text-2xl font-bold">
        <img src={Logo.src} alt="" />
      </div>
      <button
        ref={toggleBtn}
        className="toggle-menu text-2xl cursor-pointer ml-auto max-md:block z-50 md:hidden"
        onClick={() => setIsOpen(true)}
      >
        <img src={openSideBar.src} alt="" />
      </button>

      <div
        className={`max-md:fixed z-999 md:hidden flex flex-col py-6 gap-8 bg-white top-0 right-0 max-md:shadow-md max-md:w-full max-md:h-full 
          transition-all duration-500 ease-in-out 
          ${isOpen ? "max-md:translate-x-0" : "max-md:translate-x-full"}`}
      >
        <div className="flex justify-between items-center px-5">
          <img src={Isolation_Mode.src} alt="" className="h-6" />
          <button
            className="text-2xl cursor-pointer"
            onClick={() => setIsOpen(false)}
          >
            <img src={closeSideBar.src} alt="" />
          </button>
        </div>
        <ul ref={sideBar}>
          {navLinks?.map((link, index) => {
            const href = `/${link.link}`;
            const isActive = pathname === href;
            return (
              <li key={index}>
                <Link
                  className={`
                  ${isActive ? "nav-active" : ""}
                  ${index === 3 && "flex justify-between items-center w-full"}
                  py-5 px-5 font-exo border-b border-b-border flex justify-start items-center text-nowrap w-full h-full relative text-lg text-black font-medium hover:cursor-pointer hover:text-primary no-underline`}
                  href={`/${link.link}`}
                >
                  {link.content}
                  <span>
                    {index === 3 && <IoIosArrowDown className="w-4 ml-2" />}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>

        <form className="flex items-center justify-start py-8 mx-5">
          <input
            className="outline-none border-b-2 pb-1 w-full relative placeholder:text-gray-400"
            type="search"
            placeholder="Search"
            // onChange={(e) => setSearch(e.target.value)}
          />
          <input
            type="image"
            src={search.src}
            alt=""
            className="absolute right-5 pb-1"
          />
        </form>

        <button className="bg-primary text-white rounded-3xl py-2 px-15 w-fit mx-auto cursor-pointer">
          login
        </button>
      </div>

      <ul ref={sideBar} className="flex gap-4 menu h-full max-md:hidden">
        {navLinks?.map((link, index) => {
          const href = `/${link.link}`;
          const isHome = link.link === "";
          const isActive = isHome
            ? pathname === "/" || pathname.startsWith("/auth")
            : pathname.startsWith(href);

          return (
            <li key={index}>
              <Link
                className={`
          ${isActive ? "nav-active" : ""}
          px-5 font-exo flex justify-center items-center text-nowrap w-full h-full relative text-lg text-black font-medium hover:cursor-pointer hover:text-primary no-underline
        `}
                href={href}
              >
                {link.content}
                <span>
                  {index === 3 && <IoIosArrowDown className="w-4 ml-2" />}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
      <div className="flex items-center gap-4 max-lg:hidden">
        <Link href={`/auth`} className={"hover:text-primary"}>
          Login / Register
        </Link>
        <button className="rounded-full p-2 font-medium outline-none border-primary border-2">
          <IoSearch
            style={{
              color: "rgba(255, 120, 45, 1)",
              width: "20px",
              height: "20px",
            }}
          />
        </button>
      </div>
    </nav>
  );
};

export default NavBar;
