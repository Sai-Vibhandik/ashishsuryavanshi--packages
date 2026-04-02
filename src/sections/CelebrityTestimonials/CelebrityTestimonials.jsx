import img from "../../assets/Celebrity/Chaitanya_Bagul2.webp"

const CelebrityTestimonials = () => {
  return (
    <section className="w-full bg-[#0100800D] py-10 sm:py-14 lg:py-12">
      {/* Fluid container */}
      <div className="mx-auto w-full md:max-w-3xl lg:max-w-6xl px-6 sm:px-12 lg:px-10 2xl:px-32">
        {/* Heading */}
        <h2 className=" max-w-2xl text-center w-full text-[24px] sm:text-[28px] font-semibold text-black md:mx-auto">
          What Marathi Celebrities are Saying
        </h2>

        {/* Testimonials Grid */}
        <div className="mt-6 sm:mt-10 lg:mt-14 space-y-6 lg:space-y-0 lg:grid lg:grid-cols-2 lg:gap-10">
          {/* ================= Celebrity 1 ================= */}
          <div className="rounded-2xl bg-white py-4 px-6 sm:p-6 shadow-lg">
            {/* Header */}
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#EE344E] text-sm text-white">
                SB
              </div>
              <div>
                <p className="text-[18px] font-medium text-black">
                  Shraddha Bhagat
                </p>
                <p className="text-[12px] text-black">Film Actress</p>
              </div>
            </div>

            {/* Video */}
            <div className="mt-4 mx-3 overflow-hidden rounded-xl">
              <iframe
                className="h-48 sm:h-56 lg:h-64 w-full"
                src="https://www.youtube.com/embed/w0BImvStqGQ"
                title="Shraddha Bhagat Testimonial"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>

            {/* Quote */}
            <p className="mt-4 text-[14px] sm:text-[15px] font-medium text-black text-justify leading-relaxed">
              “In 1 to 2 Chiro sessions at Divine Touch, I feel a lot of{" "}
              <span className="underline">relief from my body-pain</span>{" "}
              issues. With one face-cupping session, my{" "}
              <span className="underline">skin is glowing</span>, jawline is
              feeling more defined and cheekbones are looking prominent.”
            </p>
          </div>

          {/* ================= Celebrity 2 ================= */}
          <div className="rounded-2xl bg-white py-4 px-6 sm:p-6 shadow-lg">
            {/* Header */}
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#EE344E] text-sm text-white">
                CB
              </div>
              <div>
                <p className="text-[18px] font-medium text-black">
                  Dr. Chaitanya Bagul
                </p>
                <p className="text-[12px] text-black">Film & TV Actor</p>
              </div>
            </div>

            {/* Video */}
            <div className="mt-4 mx-3 overflow-hidden rounded-xl bg-gray-100">
              <img
                src={img} 
                alt="Dr. Chaitanya Bagul Testimonial"
                className="h-48 sm:h-56 lg:h-64 w-full object-fill rounded-2xl"
              />
            </div>

            {/* Quote */}
            <p className="mt-4 text-[14px] sm:text-[15px] font-medium text-black text-justify leading-relaxed">
              “I am personally an Allopathy Doctor and instead of eating
              Allopathic medicines, I chose a{" "}
              <span className="underline">better alternative medicine</span>.
              After one session of Cupping, Massage Therapy and Skimming, I feel{" "}
              <span className="underline">completely pain-free</span>.”
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CelebrityTestimonials;
