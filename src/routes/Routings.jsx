import React from "react";
import { Route, Routes, Navigate } from "react-router-dom";

// Pages
import Home from "@/pages/home/Home";
import AboutPage from "@/pages/about/AboutPage";
import ServicesPage from "@/pages/services/ServicesPage";
import ServiceDetailPage from "@/pages/services/ServiceDetailPage";
import PortfolioPage from "@/pages/portfolio/PortfolioPage";
import CaseStudiesPage from "@/pages/portfolio/CaseStudiesPage";
import CaseStudyDetailPage from "@/pages/portfolio/CaseStudyDetailPage";
import ContactPage from "@/pages/contact/ContactPage";

const Routings = () => {
  return (
    <div>
      <Routes>
        {/* Main pages */}
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/services/:slug" element={<ServiceDetailPage />} />
        <Route path="/portfolio" element={<PortfolioPage />} />
        <Route path="/casestudies" element={<CaseStudiesPage />} />
        <Route path="/casestudies/:slug" element={<CaseStudyDetailPage />} />
        <Route path="/contact" element={<ContactPage />} />

        {/* Redirect for legacy links */}
        <Route path="/hireus" element={<Navigate to="/contact" replace />} />

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  );
};

export default Routings;
