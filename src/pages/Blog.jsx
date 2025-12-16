import React from "react";
import useScrollReveal from "../hooks/useScrollReveal";

export default function Blog() {
  const reveal = useScrollReveal();

  const categories = [
    {
      title: "Technology & Innovation",
      desc: "Insights on emerging technologies, cloud, scalability, and real-world innovation.",
      icon: "💡",
    },
    {
      title: "AI Trends & Automation",
      desc: "Industry-changing shifts in artificial intelligence, automation, and deep learning.",
      icon: "🤖",
    },
    {
      title: "Business Growth & Strategy",
      desc: "Modern business frameworks, scaling techniques, and smart execution tactics.",
      icon: "📈",
    },
    {
      title: "Company Updates",
      desc: "Zentuerly news, product launches, announcements, achievements and milestones.",
      icon: "🏢",
    },
    {
      title: "Customer Success Stories",
      desc: "How our clients use our solutions to drive measurable business impact.",
      icon: "🌟",
    },
  ];

  return (
    <section
      ref={reveal}
      className="relative bg-[#020b11] pt-28 pb-24 px-6 text-gray-200 overflow-hidden"
    >
      {/* Authority background glow (same as Leadership) */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_10%,rgba(0,196,214,0.10),transparent_50%)]" />

      {/* Floating background orbs (animation preserved) */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-cyan-400/10 blur-3xl rounded-full animate-pulse" />
        <div className="absolute bottom-10 right-10 w-56 h-56 bg-cyan-400/10 blur-2xl rounded-full animate-float" />
      </div>

      {/* Page heading */}
      <div className="relative z-10 max-w-5xl mx-auto mb-20 text-center">
        <span className="text-[11px] tracking-[0.35em] uppercase text-cyan-400">
          Insights & Perspectives
        </span>
        <h1 className="mt-3 text-[26px] font-semibold text-gray-100">
          Zentuerly Blog
        </h1>
        <p className="mt-4 max-w-3xl mx-auto text-[14px] text-gray-400 leading-relaxed">
          Curated insights across technology, artificial intelligence, business
          growth, and organizational impact — written to inform long-term
          thinkers and builders.
        </p>
      </div>

      {/* Category Cards */}
      <div className="relative z-10 max-w-5xl mx-auto grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {categories.map((cat, i) => (
          <div
            key={i}
            className="
              group
              relative
              bg-[#071a21]/85
              border border-cyan-400/20
              backdrop-blur-xl
              rounded-3xl
              p-7
              shadow-xl
              transition-all duration-500
              hover:scale-[1.04]
              cursor-pointer
            "
          >
            {/* subtle glow (hover preserved) */}
            <div className="absolute inset-0 rounded-3xl bg-cyan-400/20 blur-2xl opacity-0 group-hover:opacity-100 transition" />

            {/* content */}
            <div className="relative">
              <div className="text-[32px] mb-4 group-hover:scale-125 transition-transform duration-500">
                {cat.icon}
              </div>

              <h3 className="text-[15px] font-medium text-gray-100 mb-2">
                {cat.title}
              </h3>

              <p className="text-[13.5px] text-gray-400 leading-relaxed">
                {cat.desc}
              </p>

              {/* Bottom divider (animation preserved) */}
              <div className="mt-6 h-[1px] w-full bg-gradient-to-r from-transparent via-cyan-400/40 to-transparent opacity-40 group-hover:opacity-100 transition-all duration-500" />
            </div>
          </div>
        ))}
      </div>

      {/* Footer note */}
      <div className="relative z-10 max-w-4xl mx-auto text-center mt-24 text-gray-400">
        <p className="text-[13px] leading-relaxed">
          New posts are published regularly as Zentuerly scales products,
          partners with enterprises, and solves complex industry challenges.
        </p>
      </div>
    </section>
  );
}
