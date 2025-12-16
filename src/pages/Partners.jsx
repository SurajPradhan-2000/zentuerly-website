import React from "react";
import { motion } from "framer-motion";

const PARTNER_CATEGORIES = [
  {
    key: "technology",
    title: "Technology Partners",
    subtitle: "Cloud, infrastructure & DevOps platforms",
    items: [
      { name: "AWS", img: "/partners/p4.jpg", desc: "Cloud infrastructure & managed services" },
      { name: "Google Cloud", img: "/partners/p5.jpg", desc: "Data, ML & scalable cloud platform" },
      { name: "Firebase", img: "/partners/p6.png", desc: "Realtime database & app tooling" },
      { name: "Meta", img: "/partners/p7.jpg", desc: "Social & platform integrations" }
    ]
  },
  {
    key: "industry",
    title: "Industry Partners",
    subtitle: "Enterprise hardware & ecosystem relationships",
    items: [
      { name: "HP", img: "/partners/p8.png", desc: "Enterprise hardware solutions" },
      { name: "Dell", img: "/partners/p9.png", desc: "Systems & storage infrastructure" },
      { name: "Local Associations", img: "/partners/p11.jpg", desc: "Regional business & trade bodies" }
    ]
  }
];

export default function Partners() {
  return (
    <section className="relative bg-[#020b11] py-28 text-gray-200 overflow-hidden">
      {/* Background authority glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_10%,rgba(0,196,214,0.10),transparent_50%)]" />

      {/* Header */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 mb-20">
        <span className="text-[11px] tracking-[0.35em] uppercase text-cyan-400">
          Strategic Ecosystem
        </span>
        <h1 className="mt-3 text-[26px] font-semibold text-gray-100">
          Partners & Alliances
        </h1>
        <p className="mt-4 max-w-3xl text-[14px] text-gray-400 leading-relaxed">
          Zentuerly collaborates with trusted technology providers, enterprise
          partners, and strategic organizations to ensure reliability, scale,
          and long-term value creation.
        </p>
      </div>

      {/* Partner Categories */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 space-y-24">
        {PARTNER_CATEGORIES.map((cat, i) => (
          <motion.div
            key={cat.key}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: i * 0.15 }}
          >
            {/* Category header */}
            <div className="mb-10">
              <h2 className="text-[18px] font-medium text-gray-100">
                {cat.title}
              </h2>
              <p className="mt-2 text-[13px] text-gray-400">
                {cat.subtitle}
              </p>
            </div>

            {/* Cards */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {cat.items.map((p, idx) => (
                <motion.div
                  key={p.name + idx}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: idx * 0.1 }}
                  className="group relative"
                >
                  {/* Glow */}
                  <div className="absolute inset-0 rounded-3xl bg-cyan-400/20 blur-2xl opacity-0 group-hover:opacity-100 transition" />

                  {/* Card */}
                  <div className="relative h-full rounded-3xl bg-[#071a21]/85 backdrop-blur-xl border border-cyan-400/20 p-6 shadow-xl">
                    {/* Logo */}
                    <div className="h-20 flex items-center mb-4">
                      <img
                        src={p.img}
                        alt={p.name}
                        className="max-h-12 grayscale group-hover:grayscale-0 transition duration-500"
                      />
                    </div>

                    {/* Content */}
                    <h3 className="text-[15px] font-medium text-gray-100">
                      {p.name}
                    </h3>
                    <p className="mt-3 text-[13.5px] text-gray-400 leading-relaxed">
                      {p.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Closing statement */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 mt-24">
        <div className="rounded-2xl bg-[#071a21]/80 border border-cyan-400/20 p-8 backdrop-blur-xl">
          <p className="text-[13.5px] text-gray-400 leading-relaxed">
            These partnerships strengthen Zentuerly’s ability to deliver
            secure, production-grade, and scalable solutions across industries
            and markets.
          </p>
        </div>
      </div>

      {/* Bottom divider */}
      <div className="mt-20 flex justify-center">
        <div className="w-48 h-[1px] bg-gradient-to-r from-transparent via-cyan-400/40 to-transparent" />
      </div>
    </section>
  );
}
