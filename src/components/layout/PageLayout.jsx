import React from "react";
import NavBar from "./NavBar";
import Newsletter from "./Newsletter";
import Footer from "./Footer";
import Section from "./Section";

/**
 * Every page shares this shell (NavBar at top, Newsletter + Footer at bottom).
 */
const PageLayout = ({ children }) => {
  return (
    <div className="w-full min-h-lvh secondary-font overflow-x-hidden">
      <NavBar />
      {children}
      <Section alt>
        <Newsletter />
      </Section>
      <Section>
        <Footer />
      </Section>
    </div>
  );
};

export default PageLayout;
