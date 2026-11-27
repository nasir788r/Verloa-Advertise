import React from "react";
import PageLayout from "@/components/layout/PageLayout";
import Contact from "@/pages/contact/sections/Contact";

const ContactPage = () => {
  return (
    <PageLayout>
      <div className="pt-4 pb-12 sm:pb-20">
        <Contact />
      </div>
    </PageLayout>
  );
};

export default ContactPage;
