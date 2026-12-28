import Image from "next/image";
import Button from "../common/Button";
import SectionHeading from "../common/SectionHeading";
import SectionText from "../common/SectionText";
import BulletList from "../common/BulletList";
import { RESIDENCE_ACT_DATA } from "@/utils/helper";

const Hero = () => {
  return (
    <section
      style={{ backgroundImage: `url(${"/assets/images/webp/Hero_bg.webp"})` }}
      className="bg-cover bg-center px-6 sm:px-6.25 bg-no-repeat relative"
    >
      <div className="container max-w-201.75 w-full mx-auto">
        <div className="row w-full flex flex-col items-center justify-center pt-15 md:pt-18 lg:pb-30 md:pb-20 pb-15">
          <h1 className="font-rubik leading-118 text-center sm:font-semibold font-bold text-[clamp(28px,7.467vw,56px)]">
            The Foundations of{" "}
            <span className="text-orange-red">German Immigration</span>{" "}
            Expertise
          </h1>

          <SectionText className="max-w-172.5 w-full text-center sm:mt-4 mt-3.5 sm:text-base text-[13.5px] leading-150">
            Herbert, our AI chatbot, is built on a comprehensive understanding
            of German immigration law. To ensure accuracy and reliability,
            Herbert&apos;s knowledge base is derived from the following
            authoritative sources:
          </SectionText>
          <Button title="Contact Us" className="sm:mt-10.5 mt-8" />
        </div>
      </div>

      <div className="container max-w-285 w-full mx-auto">
        <div className="row w-full max-w-255.75 hidden md:flex items-center justify-between gap-8">
          <div className="right max-w-119.5 w-full xl:h-72.25 h-auto">
            <SectionHeading title="Residence" highlight="Act" />

            <div className="mt-4">
              <SectionText className="text-base leading-150">
                The Aufenthaltsgesetz is the cornerstone of German immigration
                law. This act governs:
              </SectionText>

              <BulletList
                items={RESIDENCE_ACT_DATA}
                className="pl-5 mt-3 text-base leading-150"
              />

              <SectionText className="mt-3 text-base leading-150">
                Herbert utilizes this act to provide precise information on
                legal residence requirements and pathways to living in Germany.
              </SectionText>
            </div>
          </div>

          <div className="left max-w-98 w-full">
            <Image
              height={457}
              width={392}
              src="/assets/images/webp/herbert-hello.webp"
              alt="herbert hello"
            />
          </div>
        </div>

        <div className="row-md md:hidden block w-full">
          <SectionHeading as="h3" title="Residence" highlight="Act" />

          <SectionText className="text-sm leading-150 mt-3.5">
            The Aufenthaltsgesetz is the cornerstone of German immigration law.
            This act governs:
          </SectionText>

          <div className="w-full p-8 max-w-103">
            <Image
              src="/assets/images/webp/herbert-hello.webp"
              width={392}
              height={457}
              className="w-full max-w-87.5"
              alt="herbert hello"
            />
          </div>

          <div>
            <BulletList
              items={RESIDENCE_ACT_DATA}
              className="pl-5 text-sm leading-200"
            />

            <SectionText className="mt-3 text-sm leading-150">
              Herbert utilizes this act to provide precise information on legal
              residence requirements and pathways to living in Germany.
            </SectionText>
          </div>
        </div>
      </div>
      <Image
        src="/assets/images/svg/design-hero.svg"
        className="w-[clamp(24px,6.4vw,48px)] h-[clamp(169px,45.067vw,374px)] absolute top-1/2 right-0"
        width={48}
        height={374}
        alt="design"
      />
      <Image
        src="/assets/images/svg/dots-hero.svg"
        className="w-full opacity-30 h-[clamp(91px,24.267vw,185px)]"
        width={1440}
        height={185}
        alt="design"
      />
    </section>
  );
};

export default Hero;
