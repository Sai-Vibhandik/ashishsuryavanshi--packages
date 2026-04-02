import { ArrowUpRight } from "lucide-react";
import DoctorLeft1 from "../../assets/CommonQuestions/Doctor_Left_1.webp";
import DoctorLeft2 from "../../assets/CommonQuestions/Doctor_Left_2.webp";
import DoctorLeft3 from "../../assets/CommonQuestions/Doctor_Left_3.webp";
import DoctorLeft4 from "../../assets/CommonQuestions/Doctor_Left_4.webp";
import DoctorLeft5 from "../../assets/CommonQuestions/Doctor_Left_5.webp";

import DoctorRight1 from "../../assets/CommonQuestions/Right1.webp";
import DoctorRight2 from "../../assets/CommonQuestions/Right2.webp";
import DoctorRight3 from "../../assets/CommonQuestions/Right3.webp";
import DoctorRight4 from "../../assets/CommonQuestions/Right4.webp";
import DoctorRight5 from "../../assets/CommonQuestions/Right5.webp";

import Bg_Img from "../../assets/CommonQuestions/Bg_Img.webp";

const CommonQuestion = ({ exploreRef }) => {
  return (
    <section
      className="w-full py-6 md:py-8 lg:py-10 bg-cover bg-no-repeat bg-[#F2F2F9]"
      style={{
        backgroundImage: `url(${Bg_Img})`,
      }}
    >
      <div className="mx-auto w-full sm:max-w-4xl md:max-w-6xl lg:max-w-7xl sm:px-6">
        {/* Heading */}
        <div className="text-center">
          <h2 className="text-[24px] md:text-[26px] lg:text-[28px] font-semibold text-[#1E1E1E]">
            Common Questions
          </h2>
          <p className="mt-1 text-[14px] md:text-[16px] lg:text-[18px] text-[#6B7280] ">
            Real conversations, real healing
          </p>
        </div>

        <div className="mt-6 md:mt-7 lg:mt-8 space-y-5 md:space-y-6 lg:space-y-7 ">
          {/* ================= Q1 ================= */}
          <div className="flex items-center md:items-center gap-3 md:gap-3 lg:gap-4">
            <img
              src={DoctorLeft1}
              alt=""
              className="h-28 w-22 md:h-30 md:w-24 lg:h-42 lg:w-36 object-cover flex-shrink-0"
            />

            <div className="rounded-2xl bg-[#FFFFFF] px-4  py-3 md:py-4 lg:py-5 text-[14px] md:text-[16px] lg:text-[18px] xl:text-[20px] shadow max-w-xs md:max-w-2xl">
              ❓ "मुझे कोई बीमारी नहीं है।"
            </div>
          </div>

          <div className="flex items-center md:items-center justify-end gap-3 md:gap-3 lg:gap-4 pl-4 md:pl-0">
            <div className="relative rounded-2xl bg-[#010080] text-white shadow px-4 py-3 md:py-4 lg:py-5 text-[14px] md:text-[16px] lg:text-[18px] xl:text-[20px] max-w-sm md:max-w-lg">
              👉 "Perfect. यही सही समय है cleansing का. Healthy दिखने वाला शरीर
              भी toxic हो सकता है।"
              {/* Red accent square */}
              <span className="absolute -right-2 top-3 h-4 w-4 bg-[#FF4B5C] "></span>
            </div>

            <img
              src={DoctorRight1}
              alt=""
              className="h-28 w-28 md:h-30 md:w-30 lg:h-42 lg:w-42 object-cover flex-shrink-0"
            />
          </div>

          {/* ================= Q2 ================= */}
          <div className="flex items-center md:items-center gap-3 md:gap-3 lg:gap-4">
            <img
              src={DoctorLeft2}
              alt=""
              className="h-28 w-22 md:h-30 md:w-24 lg:h-42 lg:w-36 object-cover flex-shrink-0"
            />

            <div className="rounded-2xl bg-white px-4 py-3 md:py-4 lg:py-5 text-[14px] md:text-[16px] lg:text-[18px] xl:text-[20px] shadow max-w-xs md:max-w-xl">
              ❓ "BP / Sugar में safe है।"
            </div>
          </div>

          <div className="flex items-center md:items-center justify-end gap-3 md:gap-3 lg:gap-4 pl-4 md:pl-0">
            <div className="relative rounded-2xl bg-[#010080] text-white shadow px-4 py-3 md:py-4 lg:py-5 text-[14px] md:text-[16px] lg:text-[18px] xl:text-[20px] max-w-sm md:max-w-lg ">
              👉 "यह प्रोग्राम BP/Sugar जैसी समस्याओं के समाधान हेतु Gut-Level
              Healing पर आधारित है. We work under Consultation and History
              Analysis”
              {/* Red accent square */}
              <span className="absolute -right-2 top-3 h-4 w-4 bg-[#FF4B5C]"></span>
            </div>

            <img
              src={DoctorRight2}
              alt=""
              className="h-28 w-28 md:h-30 md:w-30 lg:h-42 lg:w-42 object-cover flex-shrink-0"
            />
          </div>

          {/* ================= Q3 ================= */}
          <div className="flex items-center md:items-center gap-3 md:gap-3 lg:gap-4">
            <img
              src={DoctorLeft3}
              alt=""
              className="h-28 w-22 md:h-30 md:w-24 lg:h-42 lg:w-36 object-cover flex-shrink-0"
            />

            <div className="rounded-2xl bg-white px-4 py-3 md:py-4 lg:py-5 text-[14px] md:text-[16px] lg:text-[18px] xl:text-[20px] shadow max-w-xs md:max-w-xl ">
              ❓ "Diet/exercise करना पड़ेगा?"
            </div>
          </div>

          <div className="flex items-center md:items-center justify-end gap-3 md:gap-3 lg:gap-4 pl-4 md:pl-0">
            <div className="relative rounded-2xl bg-[#010080] text-white shadow px-4 py-3 md:py-4 lg:py-5 text-[14px] md:text-[16px] lg:text-[18px] xl:text-[20px] max-w-sm md:max-w-lg">
              👉 "न extreme diet, न gym pressure. Cleansing body को heal करने
              में मदद करता है।"
              {/* Red accent square */}
              <span className="absolute -right-2 top-3 h-4 w-4 bg-[#FF4B5C]"></span>
            </div>

            <img
              src={DoctorRight3}
              alt=""
              className="h-28 w-28 md:h-30 md:w-30 lg:h-42 lg:w-42 object-cover flex-shrink-0"
            />
          </div>

          {/* ================= Q4 ================= */}
          <div className="flex items-center  md:items-center gap-3 md:gap-3 lg:gap-4">
            <img
              src={DoctorLeft4}
              alt=""
              className="h-28 w-22 md:h-30 md:w-24 lg:h-42 lg:w-36 object-cover flex-shrink-0"
            />

            <div className="rounded-2xl bg-white px-4 py-3 md:py-4 lg:py-5 text-[14px] md:text-[16px] lg:text-[18px] xl:text-[20px] shadow max-w-xs md:max-w-xl">
              ❓ "ये सच में काम करता है?"
            </div>
          </div>

          <div className="flex items-center md:items-center justify-end gap-3 md:gap-3 lg:gap-4 pl-4 md:pl-0">
            <div className="relative rounded-2xl bg-[#010080]  text-white shadow px-4 py-3 md:py-4 lg:py-5 text-[14px] md:text-[16px] lg:text-[18px] xl:text-[20px] max-w-sm md:max-w-lg">
              👉 "हजारों लोग online & offline इस protocol से healthy liver पा
              चुके हैं।"
              {/* Red accent square */}
              <span className="absolute -right-2 top-3 h-4 w-4 bg-[#FF4B5C]"></span>
            </div>

            <img
              src={DoctorRight4}
              alt=""
              className="h-28 w-28 md:h-30 md:w-30 lg:h-42 lg:w-42 object-cover flex-shrink-0"
            />
          </div>

          {/* ================= Q5 ================= */}
          <div className="flex items-center md:items-center gap-3 md:gap-3 lg:gap-4">
            <img
              src={DoctorLeft5}
              alt=""
              className="h-28 w-22 md:h-30 md:w-24 lg:h-42 lg:w-36 object-cover flex-shrink-0"
            />

            <div className="rounded-2xl bg-white px-4 py-3 md:py-4 lg:py-5 text-[14px] md:text-[16px] lg:text-[18px] xl:text-[20px] shadow max-w-xs md:max-w-6xl ">
              ❓ "Time नहीं है"
            </div>
          </div>

          <div className="flex items-center md:items-center justify-end gap-3 md:gap-3 lg:gap-4 pl-4 md:pl-0">
            <div className="relative rounded-2xl bg-[#010080]  text-white shadow px-4  py-3 md:py-4 lg:py-5 text-[14px] md:text-[16px] lg:text-[18px] xl:text-[20px] max-w-xs md:max-w-md">
              👉 "Time नहीं निकालोगे तो disease time निकाल लेगी."
              {/* Red accent square */}
              <span className="absolute -right-2 top-3 h-4 w-4 bg-[#FF4B5C]"></span>
            </div>

            <img
              src={DoctorRight5}
              alt=""
              className="h-28 w-28 md:h-30 md:w-30 lg:h-42 lg:w-42 object-cover flex-shrink-0"
            />
          </div>
        </div>

        {/* CTA */}
        <div className="mt-6 md:mt-8 lg:mt-9 rounded-2xl bg-white p-5 md:p-6 text-center shadow-lg max-w-xl mx-auto px-4">
          <p className="text-sm md:text-[16px] font-bold text-black ">
            Still have doubts?
          </p>

          <button
            onClick={() =>
              exploreRef.current?.scrollIntoView({ behavior: "smooth" })
            }
            className="group mx-auto w-full mt-2 md:mt-3 flex items-center justify-center gap-2 
              rounded-full bg-[#EE344E] px-5 py-3 text-[16px] md:text-[16px] lg:text-[18px] 
              font-semibold text-white cursor-pointer
              transition-all duration-300
              hover:bg-[#D92C44] hover:scale-102 hover:shadow-lg hover:shadow-red-900/20
              active:scale-97"
          >
            Explore Packages
            <span className="flex items-center justify-center rounded-full bg-white text-[#EE344E] transition-transform group-hover:rotate-45">
              <ArrowUpRight size={18} />
            </span>
          </button>
        </div>
      </div>
    </section>
  );
};

export default CommonQuestion;
