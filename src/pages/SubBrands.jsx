import { motion, useMotionValue, useTransform } from "framer-motion";

const brands = [
  {
    name: "Zentuerly Tech",
    desc: "Software engineering, mobile apps, AI platforms, and scalable technology systems.",
  },
  {
    name: "Zentuerly Media",
    desc: "Brand identity, creative design, performance marketing, and digital growth operations.",
  },
  {
    name: "Zentuerly Commerce",
    desc: "E-commerce platforms, retail systems, and digital selling infrastructure.",
  },
  {
    name: "Zentuerly Solutions",
    desc: "Enterprise SaaS, CRM platforms, and business automation products.",
  },
  {
    name: "Zentuerly Services",
    desc: "Technical support, maintenance, AMC, and long-term system reliability services.",
  },
];

export default function SubBrands() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useTransform(mouseY, [0, 1], [12, -12]);
  const rotateY = useTransform(mouseX, [0, 1], [-12, 12]);

  return (
    <section
      onMouseMove={(e) => {
        mouseX.set(e.clientX / window.innerWidth);
        mouseY.set(e.clientY / window.innerHeight);
      }}
      className="relative bg-[#020b11] py-28 text-gray-200 overflow-hidden"
    >
      {/* Background energy */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(0,196,214,0.14),transparent_45%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_70%,rgba(59,130,246,0.12),transparent_50%)]" />

      {/* Header */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 mb-16">
        <span className="text-[11px] tracking-[0.4em] uppercase text-cyan-400">
          Our Ecosystem
        </span>
        <h1 className="mt-3 text-[26px] font-semibold text-gray-100">
          Zentuerly Sub-Brands
        </h1>
        <p className="mt-4 max-w-3xl text-[14px] text-gray-400 leading-relaxed">
          Zentuerly operates through focused sub-brands, each built to specialize,
          scale independently, and deliver excellence across its domain.
        </p>
      </div>

      {/* 3D Floating Field */}
      <motion.div
        style={{
          rotateX,
          rotateY,
          perspective: 1400,
        }}
        className="relative z-10 max-w-6xl mx-auto px-6"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {brands.map((brand, i) => (
            <motion.div
              key={brand.name}
              initial={{ opacity: 0, scale: 0.85, y: 40 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.7, delay: i * 0.08 }}
              whileHover={{
                translateZ: 80,
                rotateX: -6,
                rotateY: 6,
              }}
              className="relative group"
            >
              {/* Outer glow */}
              <div className="absolute inset-0 rounded-3xl bg-cyan-400/25 blur-3xl opacity-0 group-hover:opacity-100 transition" />

              {/* Card */}
              <div
                className="
                  relative
                  h-full
                  rounded-3xl
                  bg-[#071a21]/85
                  backdrop-blur-xl
                  border border-cyan-400/20
                  px-7 py-7
                  shadow-xl
                "
              >
                {/* Floating indicator */}
                <div className="w-2 h-2 rounded-full bg-cyan-400 mb-4 shadow-[0_0_10px_rgba(0,196,214,0.8)]" />

                <h3 className="text-[15px] font-medium text-cyan-300">
                  {brand.name}
                </h3>

                <p className="mt-3 text-[13.5px] text-gray-400 leading-relaxed">
                  {brand.desc}
                </p>

                {/* Animated bottom line */}
                <motion.div
                  initial={{ width: 0 }}
                  whileHover={{ width: "100%" }}
                  transition={{ duration: 0.5 }}
                  className="mt-6 h-[1px] bg-gradient-to-r from-cyan-400 to-blue-500"
                />
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Depth fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#020b11] to-transparent" />
    </section>
  );
}
