import React from "react";

const terms = [
  {
    title: "Acceptance of Terms",
    text: "By accessing or using the services provided by Divine Touch Healing Center, including but not limited to chiropractic care, you agree to comply with and be bound by these Terms and Conditions. If you do not agree with any part of these Terms and Conditions, you may not access or use our services.",
  },
  {
    title: "Scope of Services",
    text: "Divine Touch Healing Center provides chiropractic care services aimed at promoting physical well-being through spinal adjustments, manipulations, and other related therapies. These services are designed to address musculoskeletal conditions and improve overall health.",
  },
  {
    title: "Professionalism",
    text: "Our chiropractors are licensed and trained professionals committed to providing high-quality care to our clients. By engaging our services, you acknowledge that our practitioners will exercise their professional judgment in determining the appropriate course of treatment for your condition.",
  },
  {
    title: "Treatment Plan",
    text: "Each client's treatment plan may vary based on individual needs and conditions. Our chiropractors will assess your health status and develop a personalized treatment plan tailored to your specific requirements. It's important to follow the prescribed treatment regimen for optimal results.",
  },
  {
    title: "Consent to Treatment",
    text: "By receiving chiropractic care at Divine Touch Healing Center, you consent to the examination, diagnosis, and treatment provided by our practitioners. You understand that chiropractic adjustments involve physical manipulation of the spine and other joints, and you agree to undergo such procedures under the guidance of our professionals.",
  },
  {
    title: "Confidentiality",
    text: "We respect your privacy and maintain confidentiality regarding your personal and medical information. All client records and discussions are kept confidential in accordance with applicable laws and regulations.",
  },
  {
    title: "Payment and Fees",
    text: "Payment for chiropractic services is due at the time of service unless other arrangements have been made in advance. We accept various forms of payment, including cash, credit/debit cards, and online transfers. Please inquire about our fee schedule for details on service charges.",
  },
  {
    title: "Appointment Cancellation Policy",
    text: "If you need to cancel or reschedule your appointment, we kindly ask for at least 24 hours' notice. Failure to provide sufficient notice may result in a cancellation fee.",
  },
  {
    title: "Disclaimer of Liability",
    text: "While we strive to provide effective and safe chiropractic care, Divine Touch Healing Center and its practitioners shall not be held liable for any adverse outcomes or damages arising from the use of our services. Clients assume all risks associated with chiropractic treatment.",
  },
  {
    title: "Amendments",
    text: "Divine Touch Healing Center reserves the right to amend or update these Terms and Conditions at any time without prior notice. It is your responsibility to review this document periodically for any changes.",
  },
];

export default function TermsAndConditions() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 sm:p-8 lg:p-12">

          {/* Title */}
          <div className="mb-8 pb-6 border-b border-gray-100">
            <h1 className="text-3xl sm:text-4xl font-bold text-gray-900">
              Terms and Conditions
            </h1>
            <p className="text-sm text-gray-500 mt-2">
              Please read these terms carefully before using our services.
            </p>
          </div>

          {/* Terms list */}
          <div className="space-y-6">
            {terms.map(({ title, text }, index) => (
              <div key={title} className="flex gap-4">
                {/* Index number */}
                <div className="flex-shrink-0 w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-teal-50 border border-teal-200 flex items-center justify-center mt-0.5">
                  <span className="text-teal-700 font-semibold text-xs sm:text-sm">
                    {index + 1}
                  </span>
                </div>
                {/* Content */}
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900 text-sm sm:text-base mb-1">
                    {title}
                  </h3>
                  <p className="text-gray-700 leading-relaxed text-sm sm:text-base text-justify">
                    {text}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Footer note */}
          <div className="mt-10 pt-6 border-t border-gray-100">
            <p className="text-xs sm:text-sm text-gray-500 text-justify">
              These Terms and Conditions are subject to change. By continuing to use our services, you agree to the most current version of this document. For any questions, please contact us at{" "}
              <a
                href="mailto:healwithdivinetouch@gmail.com"
                className="text-teal-600 hover:text-teal-700 underline"
              >
                healwithdivinetouch@gmail.com
              </a>
              .
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}