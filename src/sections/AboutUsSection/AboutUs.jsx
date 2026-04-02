import { Eye, Target, ArrowUpRight } from "lucide-react";
import AboutUsPic from "../../assets/AboutUs/AboutUsPic.webp";

const AboutUsSection = ({ exploreRef, aboutRef }) => {
  return (
    <section
      ref={aboutRef}
      className="bg-[#EE344E0D] px-6 py-12 md:px-12 lg:px-24"
    >
      <div className="mx-auto max-w-7xl">

        {/* TOP ROW → Image + Heading/Description */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-30">

          {/* Left → Image */}
          <div className="hidden lg:block">
            <div className="relative overflow-hidden rounded-3xl border-2 border-[#010080] shadow-[20px_20px_0px_0px_rgba(1,0,128,0.1)]">
              <img
                src={AboutUsPic}
                alt="Divine Touch Healing Center Team"
                className="w-full h-auto max-h-[500px] object-cover"
              />
            </div>
          </div>

          {/* Right → Heading + Description */}
          <div className="flex flex-col justify-center">
            <span className="inline-block self-start rounded-full bg-[#0100801A] px-4 py-1 text-[12px] font-medium text-[#010080] md:text-[14px]">
              About Us
            </span>

            <h2 className="mt-4 text-[23px] font-semibold leading-tight text-[#010080] md:text-[40px]">
              Divine Touch <br className="hidden md:block" /> Healing Center
            </h2>

            <p className="mt-4 text-[14px] leading-snug text-[#1E1E1E] md:text-[16px] text-justify">
              Divine Touch Healing Center is a holistic wellness space dedicated
              to root-cause healing rather than symptom management. We focus on
              understanding how toxins, lifestyle habits, and internal
              imbalances affect the body especially the liver, kidneys, and
              digestive system and how balance can be restored when the body is
              guided correctly.
            </p>

            {/* Mobile Image */}
            <div className="mt-8 block lg:hidden">
              <div className="relative overflow-hidden rounded-3xl border-2 border-[#010080] shadow-[10px_15px_30px_rgba(0,0,0,0.15)]">
                <img
                  src={AboutUsPic}
                  alt="Divine Touch Healing Center Team"
                  className="w-full object-contain"
                />
              </div>
            </div>
          </div>
        </div>

        {/* SECOND ROW → Vision + Mission */}
        <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2">

          {/* Vision */}
          <div className="rounded-2xl bg-white p-5 shadow-sm">
            <div className="flex items-center gap-3">
              <Eye size={24} className="text-[#0B0B7B]" />
              <h3 className="text-[18px] font-bold text-[#0B0B7B]">
                Vision
              </h3>
            </div>
            <p className="mt-3 text-[14px] text-[#1E1E1E] md:text-[15px] text-justify">
              To create a culture of informed healing where individuals
              understand their bodies and take charge of their health naturally.
            </p>
          </div>

          {/* Mission */}
          <div className="rounded-2xl bg-white p-5 shadow-sm">
            <div className="flex items-center gap-3">
              <Target size={22} className="text-[#0B0B7B]" />
              <h3 className="text-[18px] font-bold text-[#0B0B7B]">
                Mission
              </h3>
            </div>
            <p className="mt-3 text-[14px] text-[#4A4A4A] md:text-[15px] text-justify">
              To guide people toward long-term well-being through traditional
              healing wisdom, practical detox and cleansing methods, and a clear
              understanding of how the body heals naturally.
            </p>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-10 flex  justify-center">
          <button
            type="button"
            onClick={() =>
              exploreRef.current?.scrollIntoView({ behavior: "smooth" })
            }
            className="group flex h-12 w-full md:max-w-sm lg:max-w-xl items-center justify-center gap-3 rounded-full bg-gradient-to-r from-[#010080] to-[#0B0B7B] px-8 text-[16px] font-semibold text-white transition-all duration-300 hover:shadow-lg hover:shadow-blue-900/20 hover:scale-[1.02] sm:h-14 sm:min-w-[240px] sm:px-10 md:text-lg lg:h-[54px] lg:min-w-[260px] xl:h-[70px] xl:min-w-[280px] cursor-pointer active:scale-95 hover:scale-105"
          >
            Explore Packages
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#0B0B7B] transition-transform group-hover:rotate-45">
              <ArrowUpRight size={18} />
            </span>
          </button>
        </div>

      </div>
    </section>
  );
};

export default AboutUsSection;
