import React, { useEffect } from "react";
import PageLayout from "@/components/layout/PageLayout";
import Section from "@/components/layout/Section";
import Hero from "@/pages/home/sections/Hero";
import Results from "@/pages/home/sections/Results";
import WorkProcess from "@/pages/home/sections/WorkProcess";
import Portfolio from "@/pages/portfolio/sections/Portfolio";
import AboutPreview from "@/pages/home/sections/AboutPreview";
import Testimonials from "@/pages/home/sections/Testimonials";
import Industries from "@/pages/home/sections/Industries";
import FreqAskedQues from "@/components/sections/faq/FreqAskedQues";
import CtaBanner from "@/components/sections/CtaBanner";
import AOS from "aos";
import "aos/dist/aos.css";

const Home = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
    AOS.init({
      duration: 800,
      once: true,
      easing: "ease-out-cubic",
    });
    AOS.refresh();
  }, []);

  return (
    <PageLayout>
      {/* Dark Cosmic Galaxy Hero with Audited Performance Card & Partner Marquee */}
      <Hero />

      {/* Section 2: What We Do / One Team for Your Full-Funnel Growth */}
      <Section id="what-we-do" alt className="overflow-visible !py-12 md:!py-18">
        <Results />
      </Section>

      {/* Section 3: Our Proven Framework (01-04 Numbered Process) */}
      <Section id="process" className="overflow-visible !py-12 md:!py-18">
        <WorkProcess />
      </Section>

      {/* Section 4: Featured Case Studies for Global Businesses */}
      <Section id="portfolio" alt className="overflow-visible !py-12 md:!py-18">
        <Portfolio showViewAll />
      </Section>

      {/* Section 5: Why Choose Us (Marketing That Understands How Business Works) */}
      <Section id="about" className="overflow-visible !py-12 md:!py-18">
        <AboutPreview />
      </Section>

      {/* Section 6: Proven Impact / Video Reels Showcase (Ideas. Strategies. Results.) */}
      <Section id="testimonials" alt className="overflow-visible !py-12 md:!py-18">
        <Testimonials />
      </Section>

      {/* Section 7: Industries We Help Grow */}
      <Section id="industries" className="overflow-visible !py-12 md:!py-18">
        <Industries />
      </Section>

      {/* Section 8: Frequently Asked Questions */}
      <Section id="faq" alt className="overflow-visible !py-12 md:!py-18">
        <FreqAskedQues />
      </Section>

      {/* Section 9: Final Conversion CTA Banner */}
      <Section className="overflow-visible !py-12 md:!py-18">
        <CtaBanner />
      </Section>
    </PageLayout>
  );
};

export default Home;
