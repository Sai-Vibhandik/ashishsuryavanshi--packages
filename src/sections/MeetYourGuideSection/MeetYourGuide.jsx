import { CheckSquare } from "lucide-react";
import GuideImg from ".././../assets/MeetYourGuide/Guide.webp";
import BadgeImg from "../../assets/MeetYourGuide/Badge.webp";

const MeetYourGuide = () => {
  return (
    <section className="bg-[#010080] w-full px-5 py-12 md:pb-16 md:px-12 lg:px-24 overflow-hidden">
      <div className="mx-auto max-w-screen-2xl ">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
          
          {/* Image Wrapper */}
          <div className="relative mx-auto w-full max-w-md lg:max-w-md">
            {/* Main Image */}
            <div className="overflow-hidden rounded-3xl border-4 border-[#ffffff1a]">
              <img
                src={GuideImg}
                alt="Hr. Ashish Suryawanshi"
                className="w-full object-cover aspect-[4/5]"
              />
            </div>

            {/* Overlapping Badge - Fixed with responsive positioning */}
            <img
              src={BadgeImg}
              alt="Certified Badge"
              className="absolute -bottom-13 -right-5 w-28 md:w-32 md:-right-10 lg:w-40"
            />
          </div>

          {/* Content */}
          <div className="flex flex-col items-start">
            {/* Pill */}
            <span className="inline-block rounded-full bg-[#FFFFFF1A] px-4 py-2 text-[12px] font-normal text-[#FFFFFF] md:text-[14px]">
              Meet Your Guide
            </span>

            {/* Name */}
            <h2 className="mt-4 text-[24px] font-semibold text-[#FFFFFF] md:text-[42px] leading-tight">
              Hr. Ashish Suryawanshi
            </h2>

            {/* Description */}
            <p className="mt-4 text-[15px] leading-relaxed text-[#FFFFFF]/90 md:text-[18px] max-w-3xl text-justify">
              Ashish Suryawanshi is a holistic healer and educator who has guided thousands 
              of individuals toward better health through detoxification, cleansing therapy, 
              and lifestyle correction.
            </p>

            {/* Checklist */}
            <ul className="mt-8 grid grid-cols-1 gap-2 sm:grid-cols-2 w-full">
              {[
                "Easy-to-Understand Guidance",
                "Natural Healing Methods",
                "Prevention-First Approach",
                "Education Before Treatment",
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-3 text-[16px] text-[#FFD700] md:text-[18px]"
                >
                  <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md">
                    <CheckSquare size={16} className="text-[#FFD700]" />
                  </div>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            {/* Optional: Add a signature or button here for more desktop impact */}
          </div>
        </div>
      </div>
    </section>
  );
};

export default MeetYourGuide;