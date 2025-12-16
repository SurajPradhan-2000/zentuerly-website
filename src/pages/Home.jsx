import React from "react";
import HeroSection from "../components/HeroSection";
import PartnerLogos from "../components/PartnerLogos";
import RandomStars from "../components/RandomStars";
import CompanySection from "../components/CompanySection";
import ReviewsSection from "../components/ReviewsSection";
import PartnersGrid from "../components/PartnersGrid";
import ContactInfoSection from "../components/ContactInfoSection";

export default function Home() {
  return (
    <>
      <HeroSection />
      <PartnerLogos />
      <section className="max-w-6xl mx-auto px-6 py-10 text-gray-300">
        <h2 className="text-2xl font-semibold mb-4">Welcome to Zentuerly</h2>
        <p>
          Zentuerly is a multi-domain innovation company focused on building scalable digital products,
          enterprise solutions, and consumer brands. We focus on clarity, execution, and measurable impact.
        </p>
        <CompanySection />
        <PartnersGrid />
        <ReviewsSection />
        <ContactInfoSection />
      </section>
    </>
  );
}
