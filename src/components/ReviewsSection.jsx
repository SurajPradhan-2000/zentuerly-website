import React from "react";
import useScrollReveal from "../hooks/useScrollReveal";

const reviews = [
  { name: "John Stark", text: "Zentuerly is transforming industries with top-tier tech." },
  { name: "Sophia Miles", text: "Their execution and attention to detail is world-class." },
  { name: "Michael Trent", text: "A reliable partner for enterprise solutions." },
];

export default function ReviewsSection() {
  const reveal = useScrollReveal();

  return (
    <section
      ref={reveal}
      className="relative w-full bg-[#020b11] py-20 px-6 overflow-hidden"
    >
      {/* Leadership-style background glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_10%,rgba(0,196,214,0.10),transparent_50%)]" />

      <h2 className="relative text-3xl font-bold text-cyan-300 mb-12 text-center">
        Client Reviews
      </h2>

      <div className="relative reviews-wrapper">
        <div className="reviews-marquee">
          {[...reviews, ...reviews].map((r, i) => (
            <div
              key={i}
              className="
                card-glow
                bg-[#062a2f]/40
                rounded-2xl
                p-6
                min-w-[320px]
                shadow-xl
                border border-cyan-400/20
              "
            >
              <p className="italic text-lg">“{r.text}”</p>
              <h4 className="mt-4 font-bold text-cyan-300">
                — {r.name}
              </h4>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
