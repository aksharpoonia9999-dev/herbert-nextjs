"use client";

import useReveal from "./useReveal";

const VARIANTS = {
  orange: {
    button: "bg-sandy-orange border-sandy-orange",
    fill: "bg-white",
    text: "text-white group-hover:text-sandy-orange",
  },
  white: {
    button: "bg-white border-white",
    fill: "bg-sandy-orange",
    text: "text-sandy-orange group-hover:text-white",
  },
  outline: {
    button: "bg-sandy-orange border-white",
    fill: "bg-white",
    text: "text-white group-hover:text-sandy-orange",
  },
};

const SIZES = {
  sm: "active:scale-80 transition-all duration-300 ease-in-out sm:max-w-34 w-full sm:h-11.75 max-w-31.5 h-11.25",
  lg: "px-6 py-3.5 max-sm:w-full",
};

const Button = ({
  title,
  variant = "orange",
  size = "sm",
  className = "",
  delay,
  ...props
}) => {
  const style = VARIANTS[variant];
  const ref = useReveal({ delay });

  return (
    <button
      ref={ref}
      type="button"
      className={`group relative cursor-pointer overflow-hidden flex items-center justify-center border rounded-lg ${SIZES[size]} ${style.button} ${className}`}
      {...props}
    >
      <span
        className={`absolute inset-0 z-0 translate-x-[110%] group-hover:translate-x-0 transition-transform duration-500 ease-in-out ${style.fill}`}
      ></span>
      <span
        className={`font-rubik relative z-10 font-semibold text-base leading-117 transition-all duration-300 ease-in max-sm:text-sm ${style.text}`}
      >
        {title}
      </span>
    </button>
  );
};

export default Button;
