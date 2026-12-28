"use client";

import useReveal from "./useReveal";
import Image from "next/image";

const StepItem = ({
  img,
  alt,
  width,
  height,
  title,
  delay,
  imgClass,
  className = "",
  circleClass = "size-10",
  textClass = "mt-4 text-xl",
}) => {
  const ref = useReveal({ delay });

  return (
    <div ref={ref} className={className}>
      <div
        className={`${circleClass} bg-sandy-orange rounded-full flex items-center justify-center`}
      >
        <Image
          src={img}
          alt={alt}
          width={width}
          height={height}
          className={imgClass}
        />
      </div>
      <p
        className={`${textClass} text-black font-medium font-lato leading-120`}
      >
        {title}
      </p>
    </div>
  );
};

export default StepItem;
