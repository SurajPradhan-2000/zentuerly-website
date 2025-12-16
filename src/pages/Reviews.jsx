import { motion, useMotionValue, useTransform } from "framer-motion";

const reviews = [
  "Zentuerly delivered our project on time with exceptional quality.",
  "Professional, transparent, and highly skilled team.",
  "Their tech solutions improved our business productivity significantly.",
];

export default function Reviews() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const glowX = useTransform(mouseX, [0, 1], ["-30%", "30%"]);
  const glowY = useTransform(mouseY, [0, 1], ["-30%", "30%"]);

  return (
    <section
      onMouseMove={(e) => {
        mouseX.set(e.clientX / window.innerWidth);
        mouseY.set(e.clientY / window.innerHeight);
      }}
      className="relative overflow-hidden bg-[#020b11] py-24 text-gray-200"
    >
      {/* Soft mouse glow */}
      <motion.div
        style={{ x: glowX, y: glowY }}
        className="absolute top-1/2 left-1/2 w-[420px] h-[420px] bg-cyan-500/10 rounded-full blur-[160px]"
      />

      {/* Header */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 mb-14">
        <span className="text-[11px] tracking-[0.35em] text-cyan-400 uppercase">
          Trusted By Clients
        </span>
        <h2 className="mt-4 text-[22px] font-semibold text-gray-100">
          Real Experiences. Real Impact.
        </h2>
      </div>

      {/* Fade edges */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-[#020b11] to-transparent z-20" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-[#020b11] to-transparent z-20" />

      {/* BACK LAYER */}
      <motion.div
        animate={{ x: ["0%", "50%"] }}
        transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
        className="flex gap-8 px-6 opacity-40 mb-10"
      >
        {[...reviews, ...reviews].map((text, i) => (
          <div
            key={`back-${i}`}
            className="min-w-[300px] rounded-xl border border-white/10 bg-[#04141b] px-6 py-4 text-sm"
          >
            <p className="text-gray-400">{text}</p>
          </div>
        ))}
      </motion.div>

      {/* FRONT LAYER */}
      <motion.div
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 35, repeat: Infinity, ease: "linear" }}
        className="relative z-10 flex gap-10 px-6"
      >
        {[...reviews, ...reviews].map((text, i) => (
          <motion.div
            key={`front-${i}`}
            whileHover={{
              scale: 1.08,
              rotateX: 6,
              rotateY: -6,
            }}
            transition={{ type: "spring", stiffness: 180, damping: 16 }}
            className="
              min-w-[340px]
              rounded-2xl
              bg-[#061821]
              border border-white/10
              px-7 py-6
              shadow-xl
            "
          >
            <span className="block text-cyan-400/70 text-xl mb-3">“</span>
            <p className="text-[14px] leading-relaxed text-gray-300">
              {text}
            </p>
          </motion.div>
        ))}
      </motion.div>

      {/* Bottom divider */}
      <div className="relative z-10 mt-20 flex justify-center">
        <div className="h-[1px] w-48 bg-gradient-to-r from-transparent via-cyan-400/30 to-transparent" />
      </div>
    </section>
  );
}
