import {
  Leaf,
  ArrowDown,
  Scale,
  HeartHandshake,
  ArrowDownWideNarrow,
  Sprout,
} from "lucide-react";

const WhyThesePrograms = ({therapyRef}) => {
  return (
    <section
    ref={therapyRef}
     className="bg-[#EE344E0D] py-8 md:py-20">
      {/* Inner Container: Expanding from max-w-md to max-w-6xl */}
      <div className="mx-auto max-w-7xl px-6">
        
        {/* Pill */}
        <div className="flex justify-center">
          <span className="rounded-full bg-[#0100801A] px-5 py-1.5 text-xs md:text-lg lg:text-xl font-semibold tracking-wider text-[#010080]">
            Why These Programs
          </span>
        </div>

        {/* Heading */}
        <h2 className="mt-6 text-center text-2xl md:text-4xl font-semibold leading-tight text-black">
          Modern Lifestyle Creates{" "}
          <br className="hidden md:block" />
          <span className="text-[#EE344E]">Internal Overload.</span>
          <br className="hidden md:block" />
          <span className="md:mt-2 inline-block">
            These Packages{" "}
            <span className="underline decoration-[#EE344E] decoration-2 underline-offset-4">
              Address the Root.
            </span>
          </span>
        </h2>

        {/* Paragraphs  */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6 xl:gap-12">
          <p className=" text-[16px] md:text-lg leading-relaxed text-[#000000] text-justify tracking-tight">
            Daily stress, processed food, pollution, irregular sleep, and emotional load gradually overload the liver, gut, kidneys,and hormonal system. Over time, this internal burden affects energy, digestion, skin clarity, mood, and overall balance.
          </p>

          <p className="text-justify text-[16px] md:text-lg leading-relaxed text-[#000000] tracking-tight">
            These packages are designed to support the body's natural cleansing
            process so it can function efficiently again.
          </p>
        </div>

        {/* Emphasis */}
        <div className="mt-10 md:mt-16 text-center">
          <p className="text-2xl md:text-3xl font-semibold text-black ">
            They do not force the body.
            <br />
            <span className="text-[#EE344E] ">They guide it.</span>
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          <BenefitCard
            icon={<Leaf size={24} />}
            text="Supports natural detox pathways"
          />
          <BenefitCard
            icon={<ArrowDownWideNarrow size={24} />}
            text="Helps reduce internal overload"
          />
          <BenefitCard
            icon={<Scale size={24} />}
            text="Encourages balance instead of suppression"
          />
          <BenefitCard
            icon={<Sprout size={24} />}
            text="Designed to be gentle and sustainable"
          />
        </div>
      </div>
    </section>
  );
};

/* ------------------------------------------------------------------ */
/* Benefit Card                  */
/* ------------------------------------------------------------------ */

const BenefitCard = ({ icon, text }) => {
  return (
    <div className="flex flex-row lg:flex-col items-center lg:items-start gap-4 rounded-2xl border border-[#D5D5FF] bg-[#D5D5FF1A] p-5 shadow-sm transition-all hover:shadow-md hover:-translate-y-1">
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#010080] text-[#EE344E]">
        {icon}
      </div>
      <p className="text-base md:text-[17px] font-semibold text-black leading-snug">
        {text}
      </p>
    </div>
  );
};

export default WhyThesePrograms;