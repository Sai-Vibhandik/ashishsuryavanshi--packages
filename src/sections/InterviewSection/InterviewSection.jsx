const InterviewSection = () => {
  return (
    <section className="w-full bg-[#0100800D] py-10 sm:py-14 lg:py-12">
      <div className="mx-auto w-full md:max-w-3xl lg:max-w-6xl px-6 sm:px-12 lg:px-10 2xl:px-32">
        
        {/* Heading */}
        <h2 className="max-w-2xl text-center w-full text-[24px] sm:text-[28px] font-semibold text-black md:mx-auto">
          Interviews
        </h2>

        {/* Video Cards */}
        <div className="mt-6 sm:mt-10 lg:mt-14 space-y-6 lg:space-y-0 lg:grid lg:grid-cols-2 lg:gap-10">
          
          {/* Interview 1 */}
          <div className="rounded-2xl bg-white py-4 px-6 sm:p-6 shadow-lg hover:shadow-xl transition">
            
            {/* Header */}
            <div className="flex items-center gap-3 mb-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#EE344E] text-sm text-white font-medium">
                CU
              </div>
              <div>
                <p className="text-[17px] font-medium text-black">
                  Chinmay Udgirkar
                </p>
                <p className="text-[12px] text-gray-500">
                  Celebrity Interview
                </p>
              </div>
            </div>

            {/* Video */}
            <div className="mt-3 overflow-hidden rounded-xl border">
              <iframe
                className="h-48 sm:h-56 lg:h-64 w-full"
                src="https://www.youtube.com/embed/aikpZSc8WkA"
                title="Interview with Chinmay Udgirkar"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>

          {/* Interview 2 */}
          <div className="rounded-2xl bg-white py-4 px-6 sm:p-6 shadow-lg hover:shadow-xl transition">
            
            {/* Header */}
            <div className="flex items-center gap-3 mb-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#EE344E] text-sm text-white font-medium">
                TV
              </div>
              <div>
                <p className="text-[17px] font-medium text-black">
                  National Television Interview
                </p>
                <p className="text-[12px] text-gray-500">
                  Media Appearance
                </p>
              </div>
            </div>

            {/* Video */}
            <div className="mt-3 overflow-hidden rounded-xl border">
              <iframe
                className="h-48 sm:h-56 lg:h-64 w-full"
                src="https://www.youtube.com/embed/wxr_0fvimAw"
                title="National TV Interview"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default InterviewSection;
