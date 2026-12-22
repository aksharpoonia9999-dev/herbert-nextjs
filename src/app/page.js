import Faq from "@/components/HomePage/Faq";
import Features from "@/components/HomePage/Features";
import FormsChecklist from "@/components/HomePage/FormsChecklist";
import Hero from "@/components/HomePage/Hero";
import Plan from "@/components/HomePage/Plan";
import Resource from "@/components/HomePage/Resource";
import React from "react";

const page = () => {
  return (
    <>
      <Hero />
      <FormsChecklist />
      <Features />
      <Plan />
      <Resource />
      <Faq />
    </>
  );
};

export default page;
