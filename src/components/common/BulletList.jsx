"use client";

import useReveal from "./useReveal";

const BulletList = ({ items, className = "" }) => {
  const ref = useReveal({ children: true });

  return (
    <ul
      ref={ref}
      className={`list-disc text-charcoal font-normal font-lato ${className}`}
    >
      {items.map((obj, idx) => (
        <li key={idx}>{obj.title}</li>
      ))}
    </ul>
  );
};

export default BulletList;
