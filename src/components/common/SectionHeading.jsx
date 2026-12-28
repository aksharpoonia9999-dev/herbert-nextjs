"use client";

import useReveal from "./useReveal";

const SectionHeading = ({ as: Tag = "h2", title, highlight }) => {
  const ref = useReveal();

  return (
    <Tag
      ref={ref}
      className="text-[clamp(24px,6.4vw,48px)] font-rubik font-semibold leading-120"
    >
      {title} <span className="text-orange-red">{highlight}</span>
    </Tag>
  );
};

export default SectionHeading;