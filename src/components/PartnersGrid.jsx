import React from "react";
import useScrollReveal from "../hooks/useScrollReveal";

const partners = [
  { name: "TechNova", img: "/partners/p1.png", desc: "AI & Cloud Integration" },
  { name: "CyberVault", img: "/partners/p2.png", desc: "Security Solutions" },
  { name: "SoftMatrix", img: "/partners/p3.png", desc: "Enterprise Systems" },
];

export default function PartnersGrid() {
  const reveal = useScrollReveal();

  return (
    <section
      ref={reveal}
      className="relative w-full bg-[#020b11] py-20 px-6 overflow-hidden"
    >
      {/* Leadership-style background glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_10%,rgba(0,196,214,0.10),transparent_50%)]" />

      <h2 className="relative text-3xl font-bold text-cyan-300 mb-12 text-center">
        Our Partners
      </h2>

      <div className="relative max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 perspective-[1200px]">
        {partners.map((p, i) => (
          <div
            key={i}
            className="
              partner-card
              bg-[#062a2f]/40
              rounded-2xl
              p-6
              shadow-xl
              border border-cyan-400/20
              transition-all duration-500
            "
            onMouseMove={(e) => {
              const card = e.currentTarget;
              const rect = card.getBoundingClientRect();

              const x = e.clientX - rect.left;
              const y = e.clientY - rect.top;

              const centerX = rect.width / 2;
              const centerY = rect.height / 2;

              const rotateX = -(y - centerY) / 18;
              const rotateY = (x - centerX) / 18;

              card.style.transform = `
                rotateX(${rotateX}deg)
                rotateY(${rotateY}deg)
                translateY(-6px)
              `;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform =
                "rotateX(0deg) rotateY(0deg)";
            }}
          >
            <img
              src={p.img}
              alt={p.name}
              className="w-full h-40 object-contain rounded-xl mb-4"
            />

            <h3 className="text-xl font-semibold text-gray-100">
              {p.name}
            </h3>
            <p className="text-gray-400 mt-2">
              {p.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
