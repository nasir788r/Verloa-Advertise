import React, { useEffect } from "react";
import PageLayout from "@/components/layout/PageLayout";
import Services from "@/pages/services/sections/Services";

const ServicesPage = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <PageLayout>
      <div className="pt-24 sm:pt-28 pb-16">
        <Services showCta={true} />
      </div>
    </PageLayout>
  );
};

export default ServicesPage;
