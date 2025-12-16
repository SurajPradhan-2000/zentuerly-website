import { motion, useMotionValue, useTransform } from "framer-motion";

const events = [
  {
    title: "Corporate Events",
    desc: "End-to-end corporate event management delivering impactful experiences through strategic planning, premium execution, and flawless brand alignment.",
  },
  {
    title: "Webinars & Tech Workshops",
    desc: "Highly engaging webinars and technical workshops designed to educate audiences, showcase expertise, and foster meaningful professional interactions.",
  },
  {
    title: "CSR Activities",
    desc: "Purpose-driven CSR programs that strengthen community engagement while reinforcing your brand’s social responsibility and ethical values.",
  },
  {
    title: "Launch Events",
    desc: "High-energy product and brand launch events crafted to generate buzz, media attention, and lasting market impact.",
  },
  {
    title: "Partner Meets",
    desc: "Exclusive partner meets that build trust, encourage collaboration, and unlock long-term strategic growth opportunities.",
  },
];

export default function Events() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const glowX = useTransform(mouseX, [0, 1], ["-20%", "20%"]);
  const glowY = useTransform(mouseY, [0, 1], ["-20%", "20%"]);

  return (
    <section
      onMouseMove={(e) => {
        mouseX.set(e.clientX / window.innerWidth);
        mouseY.set(e.clientY / window.innerHeight);
      }}
      className="relative overflow-hidden bg-[#020b11] text-gray-200 py-28"
    >
      {/* ✨ Floating particles */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(30)].map((_, i) => (
          <span
            key={i}
            className="absolute w-1 h-1 bg-cyan-400/30 rounded-full animate-ping"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animationDuration: `${2 + Math.random() * 4}s`,
            }}
          />
        ))}
      </div>

      {/* 🔮 Mouse parallax glow */}
      <motion.div
        style={{ x: glowX, y: glowY }}
        className="absolute -top-40 -left-40 w-[500px] h-[500px] bg-cyan-500/20 rounded-full blur-[160px]"
      />
      <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-blue-500/10 rounded-full blur-[180px]" />

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9 }}
        className="relative z-10 max-w-5xl mx-auto text-center px-6"
      >
        <h1 className="text-[26px] md:text-[32px] font-semibold tracking-tight">
          Events That <span className="text-cyan-400">Create Impact</span>
        </h1>
        <p className="mt-6 text-[14px] text-gray-400 max-w-3xl mx-auto leading-relaxed">
          We design and deliver immersive, future-ready events that seamlessly blend
          creativity, technology, and strategy — ensuring every experience leaves a
          powerful and lasting impression.
        </p>
      </motion.div>

      {/* Event Cards */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 mt-24 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
        {events.map((event, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ scale: 1.08, rotateX: 8, rotateY: -8 }}
            transition={{ duration: 0.7, delay: i * 0.1 }}
            className="group relative rounded-3xl p-[1px] bg-gradient-to-br from-cyan-400/50 to-blue-500/50"
          >
            {/* Glow layer */}
            <div className="absolute inset-0 rounded-3xl blur-2xl opacity-0 group-hover:opacity-100 transition bg-cyan-400/40" />

            {/* Card */}
            <div className="relative rounded-3xl bg-[#061821]/90 p-7 h-full backdrop-blur-xl border border-white/10">
              <h3 className="text-[15px] font-medium text-cyan-300">
                {event.title}
              </h3>
              <p className="mt-4 text-[13.5px] text-gray-400 leading-relaxed">
                {event.desc}
              </p>

              {/* Animated underline */}
              <div className="mt-8 h-[2px] w-0 bg-gradient-to-r from-cyan-400 to-blue-500 group-hover:w-full transition-all duration-500" />
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
