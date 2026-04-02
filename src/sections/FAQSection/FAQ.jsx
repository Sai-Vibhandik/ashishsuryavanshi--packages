import { useState } from "react";
import { Plus, Minus } from "lucide-react";

const faqData = [
  {
    question: "How do I know which package is right for me?",
    answer:
      "The right package depends on your current health condition, digestion, energy levels, and goals. We guide you after a basic consultation so your body gets exactly what it needs.",
  },
  {
    question: "Can I do more than one package?",
    answer:
      "Yes. Many people start with one package and gradually move to deeper cleansing programs based on their body's response and healing progress.",
  },
  {
    question: "Will I need to stop my daily routine?",
    answer:
      "No. Our programs are designed to fit into your daily life without disrupting work or personal responsibilities.",
  },
  {
    question: "How soon do people notice changes?",
    answer:
      "Many people feel lighter, more energetic, and experience digestive relief within a few days. Long-term benefits build gradually with consistency.",
  },
  {
    question: "Is this suitable for long-term health?",
    answer:
      "Yes. These programs focus on root-cause healing and education, making them safe and effective for long-term wellness.",
  },
];

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="bg-white w-full py-8 md:py-10 lg:py-12">
      <div className="mx-auto max-w-md sm:max-w-xl md:max-w-3xl lg:max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="text-center">
          <h2 className="text-[24px] md:text-[26px] lg:text-[28px] font-semibold text-black">
            Frequently Asked Questions
          </h2>
          <p className="mt-2 text-[14px] md:text-[16px] lg:text-[18px] text-gray-600">
            Find answers to common questions about our cleansing programs
          </p>
        </div>

        <div className="mt-6 md:mt-8 lg:mt-10 space-y-4 md:space-y-5 lg:space-y-6">
          {faqData.map((faq, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                key={index}
                className="rounded-2xl bg-[#0100801A] px-4 py-3 md:px-5 md:py-4 lg:px-6 lg:py-6"
              >
                <button
                  onClick={() => toggle(index)}
                  className="flex w-full items-center justify-between text-left cursor-pointer"
                >
                  <span className="text-[14px] md:text-[16px] lg:text-[18px] font-medium text-black pr-4">
                    {faq.question}
                  </span>

                  <span
                    className={`flex-shrink-0 transition-transform duration-300 ${
                      isOpen ? "rotate-180" : "rotate-0"
                    }`}
                  >
                    {isOpen ? (
                      <Minus className="h-5 w-5 md:h-6 md:w-6" />
                    ) : (
                      <Plus className="h-5 w-5 md:h-6 md:w-6" />
                    )}
                  </span>
                </button>

                {/* Smooth Animated Content */}
                <div
                  className={`
                    overflow-hidden
                    transition-all
                    duration-300
                    ease-in-out
                    ${isOpen ? "max-h-96 opacity-100 mt-3 md:mt-4" : "max-h-0 opacity-0"}
                  `}
                >
                  <p className="text-[13px] md:text-[14px] lg:text-[16px] text-gray-600 leading-relaxed text-justify">
                    {faq.answer}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FAQ;