"use cache";

import Image from "next/image";
import Link from "next/link";
import Icons from "./Icons";
import { FOOTER_DATA } from "@/utils/helper";

const linkClass =
  "text-charcoal leading-150 font-lato font-normal hover:text-sandy-orange transition-all duration-300 ease-in";

const socialBg =
  "bg-[linear-gradient(241.09deg,rgba(255,76,36,0.15)_-34.32%,rgba(255,227,108,0.15)_109.3%)]";

const Footer = async () => {
  const currentYear = new Date().getFullYear();
  const { logo, description, columns, social, copyright } = FOOTER_DATA;

  return (
    <footer className="bg-warm-ivory">
      <div className="footer-container pt-53 max-sm:pt-57 max-w-295 px-5 mx-auto pb-12.5 max-sm:pb-10.5">
        <div className="footer-row flex justify-between gap-x-10 gap-y-10 max-lg:flex-wrap">
          <div className="left max-w-103">
            <Link href={logo.path}>
              <Image
                src={logo.src}
                alt={logo.alt}
                width={logo.width}
                height={logo.height}
                className="max-sm:max-w-52.5 max-sm:min-h-16"
              />
            </Link>
            <p className="font-normal text-base font-lato text-charcoal mt-3.75">
              {description}
            </p>
          </div>

          <div className="right max-w-129.5 flex justify-between mt-4 w-full max-sm:flex-wrap max-sm:max-w-72.75">
            {columns.map((col) => (
              <div key={col.id}>
                <h4 className="font-medium font-lato text-base text-dark mb-4">
                  {col.title}
                </h4>
                <ul className="flex flex-col gap-2">
                  {col.links.map((link) => (
                    <li key={link.id} className="flex">
                      <Link href={link.path} className={linkClass}>
                        {link.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            <div>
              <h4 className="font-medium font-lato text-base text-dark mb-4 max-sm:mt-8">
                {social.title}
              </h4>
              <div className="gap-3 flex">
                {social.links.map((item) => (
                  <a
                    key={item.id}
                    href={item.path}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={item.icon}
                  >
                    <div
                      className={`group size-9 flex justify-center items-center rounded-full ${socialBg} ${item.hoverBg} transition-all duration-300 ease-in-out cursor-pointer`}
                    >
                      <Icons icon={item.icon} />
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="py-4 border-t border-black/16 px-5">
        <p className="font-normal text-charcoal text-base font-lato text-center">
          Copyright © {currentYear} {copyright}
        </p>
      </div>
    </footer>
  );
};

export default Footer;
