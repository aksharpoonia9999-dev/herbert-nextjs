import Employment from "@/components/Sources/Employment";
import Faq from "@/components/Sources/Faq";
import Hero from "@/components/Sources/Hero";
import Schengen from "@/components/Sources/Schengen";
import VisaCode from "@/components/Sources/VisaCode";
import VisaHandbook from "@/components/Sources/VisaHandbook";
import { SITE } from "@/utils/site";

const title = "Sources";
const description =
  "The authoritative sources behind Herbert: the German Residence Act, employment rules, the EU Visa Code and official visa handbooks.";

export const metadata = {
  title,
  description,
  alternates: {
    canonical: "/sources",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/sources",
    siteName: SITE.name,
    title: `${title} | ${SITE.name}`,
    description,
  },
  twitter: {
    card: "summary_large_image",
    title: `${title} | ${SITE.name}`,
    description,
  },
};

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
