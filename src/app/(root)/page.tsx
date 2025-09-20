import Banner from "@/components/Banner/Banner";
import Banner2 from "@/components/Banner2/Banner2";
import Banner3 from "@/components/Banner3/Banner3";
import Categories from "@/components/Categories/Categories";
import Featured from "@/components/Featured/Featured";
import Footer from "@/components/Footer/Footer";
import Grow from "@/components/Grow/Grow";
import Haeder from "@/components/Header/Header";
import LatestArticles from "@/components/LatestArticls/LatestArticls";
import Statistics from "@/components/Statistics/Statistics";
import React from "react";

const page = () => {
  return (
    <div>
      <Haeder />
      <div className="cont w-11/12 mx-auto">
        <Categories />
        <Featured limit={3} />
      </div>
      <Banner />  
      <Statistics />
      <Grow />
      <Banner3 />
      <Banner2 />
      <LatestArticles />
      <Footer />
    </div>
  );
};
export default page;
