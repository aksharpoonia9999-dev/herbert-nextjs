"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const useReveal = ({ delay = 0, children = false } = {}) => {
  const ref = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        {
          isMobile: "(max-width: 767px)",
          isDesktop: "(min-width: 768px)",
          reduceMotion: "(prefers-reduced-motion: reduce)",
        },
        (context) => {
          const { isMobile, reduceMotion } = context.conditions;
          if (reduceMotion) return;

          const targets = children
            ? gsap.utils.toArray(ref.current.children)
            : ref.current;

          gsap.set(targets, { transition: "none" });
          gsap.from(targets, {
            autoAlpha: 0,
            y: isMobile ? 20 : 40,
            duration: isMobile ? 0.5 : 0.8,
            delay: isMobile ? 0 : delay,
            stagger: children ? 0.12 : 0,
            ease: "power3.out",
            clearProps: "all",
            scrollTrigger: {
              trigger: ref.current,
              start: isMobile ? "top 92%" : "top 85%",
              once: true,
            },
          });
        }
      );
    },
    { scope: ref }
  );

  return ref;
};

export default useReveal;
