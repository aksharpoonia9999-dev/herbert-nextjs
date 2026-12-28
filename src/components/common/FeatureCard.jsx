"use client";

import useReveal from "./useReveal";
import Icons from "./Icons";

const FeatureCard = ({
  icon,
  title,
  delay,
  textClass = "text-[clamp(16px,4.267vw,20px)]",
}) => {
  const ref = useReveal({ delay });

  return (
    <div
      ref={ref}
      className="card max-w-62 w-38 min-[425px]:w-full sm:py-6.75 sm:px-6.25 py-4.5 px-4.25 flex flex-col items-center justify-center bg-white rounded-xl"
    >
      <Icons icon={icon} />
      <p
        className={`${textClass} font-lato text-center mt-3.5 font-medium text-black leading-120`}
      >
        {title}
      </p>
    </div>
  );
};

export default FeatureCard;
