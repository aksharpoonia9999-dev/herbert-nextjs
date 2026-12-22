"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAVDATA } from "@/utils/helper";
import Icon from "@/components/common/Icons";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  const isActive = (path) =>
    path === "/" ? pathname === "/" : pathname.startsWith(path);

  const getNavClass = (active) =>
    `relative block text-base leading-[1.5] text-charcoal
  after:absolute after:-bottom-1 after:left-1/2
  after:h-[3px] after:w-[31px] after:-translate-x-1/2
  after:origin-right after:rounded-[10px] after:bg-dark
  after:transition-transform after:duration-300 after:ease-out
  hover:after:scale-x-100
  ${
    active ? "font-semibold after:scale-x-100" : "font-normal after:scale-x-0"
  }`;

  const getMobileNavClass = (active) =>
    `relative flex items-center justify-center text-base transition-all duration-300
  after:absolute after:-bottom-2 after:left-1/2 after:h-0.5
  after:-translate-x-1/2 after:bg-[#FF492B]
  after:transition-all after:duration-300
  ${
    active
      ? "font-semibold text-charcoal after:w-12"
      : "font-normal text-charcoal after:w-0"
  }`;

  return (
    <header className="relative z-50 py-5.75 max-sm:py-3.5">
      <nav className="mx-auto max-w-297 px-6">
        <div className="flex items-center justify-between">
          <Link href="/" onClick={() => setMenuOpen(false)}>
            <Image
              width={180}
              height={54}
              src="./assets/images/svg/logo.svg"
              alt="SITE_LOGO"
              className="h-auto w-45 max-sm:max-w-29.25"
            />
          </Link>

          {/* Desktop nav */}
          <div className="mt-4.5 hidden lg:block">
            <ul className="flex gap-11">
              {NAVDATA.map((item) => (
                <li key={item.id}>
                  <Link
                    href={item.path}
                    className={getNavClass(isActive(item.path))}
                    aria-current={isActive(item.path) ? "page" : undefined}
                  >
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Mobile open button */}
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
            aria-expanded={menuOpen}
            className="flex h-6 w-6 items-center justify-center text-rich-black lg:hidden"
          >
            <Icon icon="menu" />
          </button>
        </div>

        {/* Mobile menu */}
        <div
          className={`fixed top-0 right-0 z-50 min-h-screen w-full bg-white transition-transform duration-500 ease-in-out lg:hidden ${
            menuOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex items-center justify-between px-6 py-3.5">
            <Link href="/" onClick={() => setMenuOpen(false)}>
              <Image
                width={117}
                height={36}
                src="./assets/images/svg/logo.svg"
                alt="Herbert logo"
                className="h-auto w-30.5"
              />
            </Link>

            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label="Close menu"
              className="flex h-6 w-6 items-center justify-center text-[#1E1E1E]"
            >
              <Icon icon="close" />
            </button>
          </div>

          <ul className="mt-11 px-5">
            {NAVDATA.map((item) => (
              <li key={item.id} className="border-b border-gray-200 py-6">
                <Link
                  href={item.path}
                  onClick={() => setMenuOpen(false)}
                  className={getMobileNavClass(isActive(item.path))}
                  aria-current={isActive(item.path) ? "page" : undefined}
                >
                  {item.title}
                </Link>
              </li>
            ))}
          </ul>

          <div className="px-6">
            <button
              type="button"
              className="group relative mt-8 block w-full cursor-pointer overflow-hidden rounded-lg border border-transparent bg-sandy-orange px-6 py-3.5 font-rubik text-sm font-semibold leading-[1.19] text-white transition-all duration-500 ease-in-out hover:border-sandy-orange hover:bg-transparent hover:text-sandy-orange lg:text-base"
            >
              Start your conversation with Herbert
            </button>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
