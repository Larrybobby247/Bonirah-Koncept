import React from "react";
import Hero from "../components/Hero";
import Categories from "../components/Categories";
import Services from "../components/Services";
import Contact from "../components/Contact";
import TopProd1 from "../components/TopProd1";
import TopProd2 from "../components/TopProd2";
import TopProd3 from "../components/TopProd3";
import TopProd4 from "../components/TopProd4";
import Testimonials from "../components/Testimonials";
import TopProd5 from "../components/TopProd5";
// import NewProds from "../components/NewProds";
// import TopProds from "../components/TopProds";

const Home = () => {
  return (
    <div className="flex flex-col gap-20">
      <Hero />
      <div className="px-8 md:px-14 lg:px-20 flex flex-col gap-20">
        <Categories />
        <TopProd1/>
        <TopProd2/>
        <TopProd3/>
        <Services />
        <TopProd4/>
        <TopProd5/>
        <Testimonials/>
        <Contact />
      </div>
    </div>
  );
};

export default Home;
