import Image from "next/image";
import SectionHeading from "../common/SectionHeading";
import SectionText from "../common/SectionText";
import StepItem from "../common/StepItem";
import { EMPLOYMENT_DATA } from "@/utils/helper";

const Employment = () => {
  return (
    <section className="w-full xl:min-h-190.75 min-h-fit relative overflow-y-hidden bg-white lg:py-30 md:py-20 py-15">
      <div className="container max-w-275.75 px-6 w-full mx-auto">
        <div className="row w-full flex flex-col items-center justify-center">
          <div className="max-w-179 w-full text-center">
            <SectionHeading title="Employment" highlight="Regulation" />
            <SectionText className="text-sm sm:text-base leading-150 mt-4">
              This regulation details the conditions under which foreign
              nationals can work in Germany. Herbert&apos;s training in the
              Beschäftigungsverordnung allows for accurate guidance on:
            </SectionText>
          </div>

          <div className="mt-[clamp(24px,6.4vw,56px)] flex justify-center md:flex-row flex-col md:justify-between w-full gap-5 items-center">
            <div className="left md:block hidden max-w-81.25 w-full">
              {EMPLOYMENT_DATA.slice(0, 2).map((obj, idx) => (
                <StepItem
                  key={idx}
                  {...obj}
                  delay={idx * 0.15}
                  className={`w-full flex flex-col justify-center items-end ${
                    idx > 0 ? "mt-[clamp(24px,14.933vw,56px)]" : ""
                  }`}
                  textClass={`mt-4 text-xl ${idx === 0 ? "text-right" : ""}`}
                />
              ))}
            </div>

            <div className="middle max-w-64.75 w-full">
              <Image
                src="/assets/images/webp/herbert-flag.webp"
                className="xl:w-64.75 xl:h-86.5 h-auto"
                width={259}
                height={346}
                alt="flag herbert"
              />
            </div>

            <div className="md-visible md:hidden block w-full">
              {[0, 2].map((start, rowIdx) => (
                <div
                  key={rowIdx}
                  className={`w-full gap-6 flex flex-row justify-between ${
                    rowIdx === 0 ? "top-md" : "bottom-md mt-6"
                  }`}
                >
                  {EMPLOYMENT_DATA.slice(start, start + 2).map((obj, idx) => (
                    <StepItem
                      key={idx}
                      {...obj}
                      imgClass={obj.mobileImgClass}
                      className={
                        idx === 0
                          ? "min-w-38"
                          : "min-w-37.75 max-w-62.5 w-37.75 min-[425px]:w-full"
                      }
                      circleClass="size-7.5 sm:size-10"
                      textClass="mt-[clamp(8px,2.133vw,16px)] text-base sm:text-xl"
                    />
                  ))}
                </div>
              ))}
            </div>

            <div className="right md:block hidden max-w-81.25 w-full">
              {EMPLOYMENT_DATA.slice(2, 4).map((obj, idx) => (
                <StepItem
                  key={idx}
                  {...obj}
                  delay={idx * 0.15}
                  className={`w-full flex flex-col justify-center ${
                    idx > 0 ? "mt-[clamp(24px,14.933vw,56px)]" : ""
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      <Image
        src="/assets/images/webp/bottom-design.webp"
        className="absolute sm:h-auto h-35.5"
        alt="bottom design"
        height={270}
        width={2149}
      />

      <Image
        src="/assets/images/svg/left-design.svg"
        width={68}
        height={343}
        className="absolute sm:top-[30%] top-[10%] sm:w-17 sm:h-85.75 w-5 h-50.75"
        alt="left-design"
      />
    </section>
  );
};

export default Employment;
