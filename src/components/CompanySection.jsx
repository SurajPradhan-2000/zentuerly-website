import React from "react";
import useScrollReveal from "../hooks/useScrollReveal";

export default function CompanySection() {
  const reveal = useScrollReveal();

  return (
    <section
      ref={reveal}
      className="relative w-full bg-[#020b11] py-20 px-6 overflow-hidden"
    >
      {/* Leadership-style background glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_10%,rgba(0,196,214,0.10),transparent_50%)]" />

      <div
        className="
          relative
          card-glow
          max-w-6xl mx-auto
          bg-[#062a2f]/40
          p-10 rounded-3xl 
          shadow-xl 
          border border-cyan-400/20
        "
      >
        <h2 className="text-3xl font-bold text-cyan-300 mb-4">
          About Zentuerly
        </h2>

        <p className="text-gray-300 text-lg leading-relaxed">
          Zentuerly Pvt. Ltd. is a multi-domain innovation company focused on
          building scalable digital products, enterprise solutions, and
          consumer brands.
        </p>
      </div>
    </section>
  );
}
