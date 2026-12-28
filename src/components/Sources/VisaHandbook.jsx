import Image from "next/image";
import SectionHeading from "../common/SectionHeading";
import SectionText from "../common/SectionText";
import BulletList from "../common/BulletList";
import { VISA_HANDBOOK_DATA } from "@/utils/helper";

const VisaHandbook = () => {
  return (
    <section className="min-h-fit w-full p-6 bg-white lg:py-30 md:py-20 py-15">
      <div className="container max-w-285 w-full mx-auto">
        <div className="row max-w-5xl w-full flex items-center justify-between md:gap-8 md:flex-row flex-col gap-14">
          <div className="left max-w-120.25 w-full">
            <SectionHeading title="Visa" highlight="Handbook" />

            <div>
              <SectionText className="text-sm sm:text-base leading-150 mt-4">
                The Visumhandbuch is a comprehensive internal document used by
                the Federal Foreign Office and German embassies. Spanning
                approximately 1,000 pages, it provides detailed guidelines on
                visa issuance. Herbert&apos;s training on this resource offers:
              </SectionText>

              <BulletList
                items={VISA_HANDBOOK_DATA}
                className="pl-5 mt-3 text-sm sm:text-base leading-150"
              />
            </div>
          </div>

          <div className="right max-w-98 w-full md:p-0 px-8.25">
            <Image
              src="/assets/images/webp/herbert-hello.webp"
              width={392}
              height={457}
              alt="herbert hello"
            />
          </div>
        </div>

        <div className="part w-full rounded-lg border border-solid border-black/16 mt-16 p-4 sm:p-6">
          <SectionText className="max-w-273 w-full text-[15px] leading-150">
            By basing its knowledge on these official sources, Herbert provides
            you with accurate, up-to-date, & reliable information on German
            immigration processes. Our commitment to using these authoritative
            resources ensures that you receive guidance aligned with current
            German immigration laws & practices.
          </SectionText>
        </div>
      </div>
    </section>
  );
};

export default VisaHandbook;
