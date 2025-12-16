import { motion } from "framer-motion";

const industries = [
  {
    title: "IT & Software Companies",
    desc:
      "Engineering scalable platforms, enterprise software, and automation systems for technology-driven organizations.",
  },
  {
    title: "Retail Shops",
    desc:
      "Digitizing retail operations with intelligent systems that enhance operations, customer engagement, and growth.",
  },
  {
    title: "Real Estate Firms",
    desc:
      "Building digital ecosystems for property firms including CRM, lead intelligence, and sales acceleration tools.",
  },
  {
    title: "Healthcare Businesses",
    desc:
      "Delivering secure, compliant digital solutions designed to improve operational workflows and patient experience.",
  },
  {
    title: "Education Institutions",
    desc:
      "Creating modern learning platforms, academic management systems, and digital infrastructure for education providers.",
  },
  {
    title: "Startups & Founders",
    desc:
      "Supporting founders from concept to scale with strong technical foundations and product strategy.",
  },
  {
    title: "Local Enterprises",
    desc:
      "Empowering local businesses with practical digital tools that drive visibility and sustainable growth.",
  },
];

export default function Clients() {
  return (
    <section className="relative bg-[#020b11] text-gray-200 py-32 overflow-hidden">
      {/* Ambient horizontal scan */}
      <motion.div
        initial={{ x: "-100%" }}
        animate={{ x: "100%" }}
        transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
        className="absolute top-1/3 h-[1px] w-full bg-gradient-to-r from-transparent via-cyan-400/30 to-transparent"
      />

      {/* Soft depth glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_60%,rgba(0,196,214,0.10),transparent_45%)]" />

      {/* Header */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 mb-24">
        <span className="text-[11px] tracking-[0.35em] uppercase text-cyan-400">
          Client Partners
        </span>
        <h1 className="mt-3 text-[24px] font-semibold text-gray-100">
          Industries We Work With
        </h1>
        <p className="mt-4 max-w-3xl text-[14px] text-gray-400 leading-relaxed">
          Zentuerly collaborates with organizations across diverse industries,
          delivering technology solutions aligned with business objectives,
          operational needs, and long-term scalability.
        </p>
      </div>

      {/* Signal Grid */}
      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-20">
          {industries.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: i * 0.12 }}
              whileHover={{
                y: -8,
                boxShadow: "0 20px 60px rgba(0,196,214,0.12)",
              }}
              className="
                relative
                border border-cyan-400/15
                bg-[#061821]/70
                backdrop-blur-xl
                rounded-2xl
                px-8 py-7
              "
            >
              {/* Corner signal */}
              <span className="absolute top-0 left-0 h-[2px] w-10 bg-cyan-400/60" />
              <span className="absolute top-0 left-0 h-10 w-[2px] bg-cyan-400/60" />

              <h3 className="text-[15px] font-medium text-cyan-300">
                {item.title}
              </h3>

              <p className="mt-4 text-[13.5px] leading-relaxed text-gray-400">
                {item.desc}
              </p>

              {/* Micro pulse */}
              <motion.div
                animate={{ opacity: [0.3, 0.8, 0.3] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute bottom-4 right-5 h-2 w-2 rounded-full bg-cyan-400"
              />
            </motion.div>
          ))}
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#020b11] to-transparent" />
    </section>
  );
}
