import Employment from "@/components/Sources/Employment";
import Faq from "@/components/Sources/Faq";
import Hero from "@/components/Sources/Hero";
import Schengen from "@/components/Sources/Schengen";
import VisaCode from "@/components/Sources/VisaCode";
import VisaHandbook from "@/components/Sources/VisaHandbook";

const page = () => {
  return (
    <>
      <Hero />
      <Schengen />
      <Employment />
      <VisaCode />
      <VisaHandbook />
      <Faq />
    </>
  );
};

export default page;
