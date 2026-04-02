import { BrowserRouter, Routes, Route } from "react-router-dom";

import CleansingSection from "./sections/CleansingPackages/CleansingSection";
import AboutUsSection from "./sections/AboutUsSection/AboutUs";
import MeetYourGuide from "./sections/MeetYourGuideSection/MeetYourGuide";
import AchievementSection from "./sections/AchievementsSection/Achivements";
import WhyThesePrograms from "./sections/WhyThesePrograms/WhyThesePrograms";
import ExplorePackages from "./sections/ExplorePackages/ExplorePackages";
import Testimonials from "./sections/Testimonials/Testimonials";
import CommonQuestion from "./sections/CommonQuestionSection/CommonQuestion";
import ClinicComments from "./sections/ClinicMoments/ClinicMoments";
import CelebrityTestimonials from "./sections/CelebrityTestimonials/CelebrityTestimonials";
import FAQ from "./sections/FAQSection/FAQ";
import Footer from "./sections/Footer/Footer";
import CartSummary from "./sections/Pages/CartSummary";
import { useRef } from "react";
import LearningWorkshops from "./sections/LearningWorkshops/LearningWorkshops";
import Checkout from "./sections/Pages/Checkout";
import Success from "./sections/Pages/Success";
import PrivacyPolicy from "./sections/Pages/PrivacyPolicy";
import TermsAndCondition from "./sections/Pages/TermsAndCondition";
import InterviewSection from "./sections/InterviewSection/InterviewSection";

const App = () => {
  const exploreRef = useRef(null);
  const aboutRef = useRef(null);
  const therapyRef = useRef(null);
  const storyRef = useRef(null);
  

  return (
    <BrowserRouter>
      <Routes>
        {/* HOME PAGE */}
        <Route
          path="/packages"
          element={
            <div className="min-h-screen w-full overflow-x-hidden">
              <CleansingSection exploreRef={exploreRef}/>
              <AboutUsSection exploreRef={exploreRef} aboutRef={aboutRef} />
              <MeetYourGuide />
              <AchievementSection />
              <WhyThesePrograms therapyRef={therapyRef} />
              <section ref={exploreRef}>
                <ExplorePackages />
              </section>
              <Testimonials storyRef={storyRef}/>
              <CommonQuestion exploreRef={exploreRef}/>
              <ClinicComments />
              <CelebrityTestimonials />
              <InterviewSection />
              <LearningWorkshops />
              <FAQ />
              <Footer aboutRef={aboutRef} therapyRef={therapyRef}  storyRef={storyRef}  exploreRef={exploreRef}/>
            </div>
          }
        />

        {/* Routes */}
        <Route path="/packages/cart" element={<CartSummary />} />
        <Route path="/packages/checkout" element={<Checkout />} />
        <Route path="/packages/success" element={<Success />}/>
        <Route path="/packages/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/packages/terms&conditions" element={<TermsAndCondition />}/>
      </Routes>
    </BrowserRouter>
  );
};

export default App;
