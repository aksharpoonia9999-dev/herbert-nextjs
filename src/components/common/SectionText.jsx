"use client";

import useReveal from "./useReveal";

const SectionText = ({ className = "", children }) => {
  const ref = useReveal();

  return (
    <p ref={ref} className={`text-charcoal font-normal font-lato ${className}`}>
      {children}
    </p>
  );
};

export default SectionText;
