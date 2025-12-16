import React from "react";
import RandomStars from "../components/RandomStars";

export default function HeroSection() {
  return (
    <section className="relative w-full h-[86vh] flex items-center justify-center text-center overflow-hidden">

      {/* ⭐ Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#062a2f] via-[#02121c] to-[#08141a]" />

      {/* ⭐ Random Theme-Matching Stars */}
      <RandomStars />

      {/* Existing decorative elements */}
      <div className="hero-stars" aria-hidden />
      <div className="hero-grid" style={{ backgroundImage: "url('/grid.svg')" }} aria-hidden />
      <div className="hero-neon" aria-hidden />

      <div className="relative z-10 max-w-5xl px-6">

        <div className="mx-auto inline-flex items-center gap-3 bg-[#0b3332]/30 border border-[#0ea5a4]/35 text-[#cff7f6] px-4 py-1 rounded-full mb-6 text-sm">
          <span className="bg-[#00c4d6] text-black rounded-full px-3 py-1 text-xs font-semibold">New feature</span>
          <span className="text-xs">Check out the team dashboard →</span>
        </div>

        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-5xl font-extrabold leading-tight">
          <span className="block text-gray-300">High-performing remote teams.</span>
          <span className="block text-white">The future of work.</span>
        </h1>

        <p className="max-w-2xl mx-auto mt-4 text-gray-400 text-base">
          Powerful, self-serve team engagement tools and analytics. Supercharge your managers & keep
          employees engaged from anywhere.
        </p>

        <div className="mt-8 flex items-center justify-center gap-4">
          <button className="rounded-full px-8 py-2 bg-gradient-to-br from-[#00c4d6] to-[#00a8c0] text-[#002b33] font-semibold cta-glow text-sm">
            ✨ Try For Free
          </button>
        </div>

        <div className="mt-12 text-gray-400 text-sm">Trusted by 4,000+ companies</div>

      </div>
    </section>
  );
}
