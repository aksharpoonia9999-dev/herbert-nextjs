import Image from "next/image";
import FeatureCard from "../common/FeatureCard";
import Button from "../common/Button";
import SectionHeading from "../common/SectionHeading";
import SectionText from "../common/SectionText";
import { VISA_CODE_DATA } from "@/utils/helper";

const VisaCode = () => {
  return (
    <section className="xl:min-h-153 w-full relative min-h-fit bg-lite-orange px-6 lg:py-25 md:py-20 py-16 ">
      <div className="container max-w-285 w-full mx-auto">
        <div className="row w-full flex min-[992]:flex-row flex-col items-center justify-between gap-7.5">
          <div className="left max-w-133 w-full flex items-center justify-center gap-6 md:gap-9">
            <div className="card-left">
              {VISA_CODE_DATA.slice(0, 1).map((obj, idx) => (
                <FeatureCard key={idx} {...obj} />
              ))}
            </div>
            <div className="card-right flex flex-col md:gap-9 gap-6 items-center justify-center">
              {VISA_CODE_DATA.slice(1).map((obj, idx) => (
                <FeatureCard key={idx} {...obj} delay={(idx + 1) * 0.15} />
              ))}
            </div>
          </div>

          <div className="right max-w-118.25 w-full">
            <SectionHeading title="Visa" highlight="Code" />
            <SectionText className="text-sm sm:text-base leading-150 mt-4">
              This code standardizes procedures for short-stay visas in the
              Schengen Area. Herbert&apos;s understanding of the Visa-Kodex
              ensures accurate information on:
            </SectionText>

            <Button title="Learn More" className="sm:mt-11 mt-8" />
          </div>
        </div>
      </div>

      <Image
        src="/assets/images/svg/white-design-right.svg"
        width={39}
        height={270}
        alt="white-design"
        className="absolute right-0 top-[16%] md:block hidden"
      />
    </section>
  );
};

export default VisaCode;
