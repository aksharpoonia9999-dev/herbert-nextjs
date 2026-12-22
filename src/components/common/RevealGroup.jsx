"use client";

import useReveal from "./useReveal";

const RevealGroup = ({ className, children }) => {
  const ref = useReveal({ children: true });

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
};

export default RevealGroup;
