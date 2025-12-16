import { motion } from "framer-motion";

const visionItems = [
  "AI-powered enterprise automation systems",
  "Multi-brand e-commerce expansion",
  "CRM & ERP SaaS platform",
  "Digital marketing intelligence system",
  "National-level partner ecosystem",
];

export default function FutureVision() {
  return (
    <section className="relative overflow-hidden bg-[#020b11] text-gray-200 py-32">
      {/* 🌌 Vertical energy beam */}
      <div className="absolute inset-0 flex justify-center pointer-events-none">
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          whileInView={{ opacity: 1, height: "100%" }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="w-[2px] bg-gradient-to-b from-transparent via-cyan-400/40 to-transparent"
        />
      </div>

      {/* 🌫️ Ambient glow fields */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1.2 }}
        className="absolute -top-40 left-1/4 w-[500px] h-[500px] bg-cyan-500/10 rounded-full blur-[160px]"
      />
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1.2, delay: 0.2 }}
        className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-blue-500/10 rounded-full blur-[200px]"
      />

      {/* CONTENT */}
      <div className="relative z-10 max-w-6xl mx-auto px-6">
        {/* HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
          className="max-w-3xl mb-24"
        >
          <span className="text-xs tracking-[0.3em] text-cyan-400 uppercase">
            Future Vision & Projects
          </span>

          <h1 className="mt-4 text-3xl md:text-4xl font-bold">
            Vision 2030
          </h1>

          <p className="mt-6 text-gray-400 leading-relaxed text-sm">
            Our future vision is centered on building a diversified ecosystem of
            technology-driven products, scalable digital platforms, and trusted
            consumer brands — designed to operate globally and evolve continuously
            with market demands.
          </p>
        </motion.div>

        {/* VISION NODES */}
        <div className="relative space-y-20">
          {visionItems.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: i % 2 === 0 ? -120 : 120 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.9, delay: i * 0.15 }}
              className={`relative flex ${
                i % 2 === 0 ? "justify-start" : "justify-end"
              }`}
            >
              {/* Connector dot */}
              <span className="absolute left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-cyan-400 shadow-[0_0_15px_rgba(0,196,214,0.8)]" />

              {/* Node */}
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="
                  max-w-md
                  bg-[#061821]/80 backdrop-blur-xl
                  border border-cyan-400/20
                  rounded-2xl px-7 py-5
                  shadow-xl
                "
              >
                <p className="text-sm leading-relaxed text-gray-300">
                  {item}
                </p>

                {/* Animated signal line */}
                <div className="mt-5 h-[1px] w-full overflow-hidden bg-cyan-400/20">
                  <motion.div
                    initial={{ x: "-100%" }}
                    whileInView={{ x: "100%" }}
                    transition={{
                      duration: 1.2,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                    className="h-full w-1/2 bg-gradient-to-r from-transparent via-cyan-400 to-transparent"
                  />
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
