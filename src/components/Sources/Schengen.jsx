import Image from "next/image";
import SectionHeading from "../common/SectionHeading";
import SectionText from "../common/SectionText";
import BulletList from "../common/BulletList";
import { SCHENGEN_DATA } from "@/utils/helper";

const Schengen = () => {
  return (
    <section className="bg-lite-orange py-16 md:py-18 relative">
      <div className="container max-w-329.5 w-full mr-auto">
        <div className="row w-full flex items-center md:flex-row flex-col justify-between md:gap-x-8 gap-y-14">
          <div className="md:max-w-175.25 w-full">
            <Image
              src="/assets/images/webp/schengen-family.webp"
              width={701}
              height={602}
              className="w-full xl:h-150.5 object-cover h-auto"
              alt="family"
            />
          </div>

          <div className="max-w-130.25 px-6 w-full">
            <SectionHeading title="Schengen Borders" highlight="Code" />

            <SectionText className="max-w-117.5 w-full mt-4 text-sm sm:text-base leading-150">
              As part of the Schengen Area, Germany adheres to this code for
              border control. Herbert&apos;s knowledge of the Schengener
              Grenzkodex covers:
            </SectionText>

            <BulletList
              items={SCHENGEN_DATA}
              className="px-5 mt-3 text-sm sm:text-base leading-150"
            />
          </div>
        </div>
      </div>

      <Image
        src="/assets/images/svg/white-design.svg"
        width={39}
        height={270}
        className="absolute top-[70%] md:top-1/2 right-0 w-[clamp(23px,6.133vw,39px)] h-[clamp(182px,48.533vw,270px)]"
        alt="white design"
      />
    </section>
  );
};

export default Schengen;
