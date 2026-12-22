import Button from "../common/Button";
import { FAQ_BUTTONS_DATA } from "@/utils/helper";

const Faq = () => {
  return (
    <div className="mx-auto px-6 w-full max-w-297 -mb-35 relative">
      <div className=" flex items-center justify-center bg-sandy-orange w-full py-16 max-lg:p-5 rounded-xl flex-col">
        <div className="flex items-center justify-center flex-col">
          <h2 className="font-semibold text-5xl font-rubik text-white leading-119 max-sm:text-2xl max-sm:leading-117 max-md:text-4xl max-w-158 mb-4 text-center">
            Need Help in Your Visa? Ask Herbert Now!
          </h2>
          <p className="font-lato text-white font-normal max-sm:max-w-75 text-center text-base max-sm:text-sm leading-150 max-w-132">
            Lorem ipsum dolor sit amet consectetur adipiscing eli mattis sit
            phasellus mollis sit aliquam sit nullam.
          </p>

          <div className="flex items-center justify-center gap-4 mt-10.5 flex-wrap">
            {FAQ_BUTTONS_DATA.map((obj, idx) => (
              <Button
                key={idx}
                title={obj.title}
                variant={obj.variant}
                size="lg"
                delay={idx * 0.15}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Faq;
