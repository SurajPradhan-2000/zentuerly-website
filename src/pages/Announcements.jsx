import { useState } from "react";
import { Bell, Shield, Calendar, Megaphone, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const data = [
  {
    id: 1,
    title: "New Service Rollout",
    desc: "Enterprise AI automation, cloud optimization, and analytics solutions are now live.",
    category: "Technology",
    date: "March 2025",
    important: true,
    icon: Megaphone
  },
  {
    id: 2,
    title: "Holiday Working Schedule",
    desc: "Support availability adjusted during upcoming national holidays.",
    category: "Operations",
    date: "February 2025",
    icon: Calendar
  },
  {
    id: 3,
    title: "App Version Update",
    desc: "Security upgrades, performance improvements, and UI enhancements deployed.",
    category: "Technology",
    date: "January 2025",
    icon: Bell
  },
  {
    id: 4,
    title: "Office Timings & Locations",
    desc: "Updated office hours and new regional operations announced.",
    category: "Operations",
    date: "January 2025",
    icon: Calendar
  },
  {
    id: 5,
    title: "Internal Policy Update",
    desc: "Revised data protection, compliance, and internal conduct policies are effective.",
    category: "Policy",
    date: "December 2024",
    icon: Shield
  }
];

export default function Announcements() {
  const [filter, setFilter] = useState("All");
  const [active, setActive] = useState(null);

  const filtered =
    filter === "All" ? data : data.filter((a) => a.category === filter);

  return (
    <section className="relative bg-[#020b11] py-28 px-6 text-gray-200 overflow-hidden">

      {/* Background authority glow — SAME AS LEADERSHIP */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_10%,rgba(0,196,214,0.10),transparent_50%)]" />

      {/* HEADER */}
      <div className="relative z-10 max-w-5xl mx-auto text-center mb-20">
        <span className="text-[11px] tracking-[0.35em] uppercase text-cyan-400">
          Company Updates
        </span>
        <h1 className="mt-3 text-[26px] font-semibold text-gray-100">
          Announcements
        </h1>
        <p className="mt-4 text-[14px] text-gray-400 max-w-2xl mx-auto leading-relaxed">
          Official company communications, operational notices, and service updates.
        </p>
      </div>

      {/* FILTERS */}
      <div className="relative z-10 flex justify-center gap-3 mb-16 flex-wrap">
        {["All", "Technology", "Operations", "Policy"].map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-4 py-2 rounded-full text-[12.5px] border transition-all
              ${
                filter === f
                  ? "bg-cyan-400 text-[#002b33] border-cyan-400"
                  : "border-cyan-400/30 text-gray-400 hover:text-gray-200"
              }`}
          >
            {f}
          </button>
        ))}
      </div>

      {/* ANNOUNCEMENT LIST */}
      <div className="relative z-10 max-w-5xl mx-auto space-y-6">
        {filtered.map((item, i) => {
          const Icon = item.icon;
          return (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              onClick={() => setActive(item)}
              className="
                relative cursor-pointer
                bg-[#071a21]/85
                border border-cyan-400/20
                rounded-2xl p-6
                flex gap-5
                hover:scale-[1.02]
                transition-all duration-500
              "
            >
              {item.important && (
                <span className="absolute -top-3 -right-3 bg-cyan-400 text-[#002b33] text-[11px] px-3 py-1 rounded-full font-medium">
                  Important
                </span>
              )}

              <div className="w-12 h-12 rounded-xl bg-[#071a21] border border-cyan-400/30
                              flex items-center justify-center text-cyan-300">
                <Icon size={20} />
              </div>

              <div>
                <h3 className="text-[15px] font-medium text-gray-100">
                  {item.title}
                </h3>
                <p className="text-[13.5px] text-gray-400 mt-2 leading-relaxed">
                  {item.desc}
                </p>
                <div className="text-[12px] text-cyan-300/80 mt-3">
                  {item.category} • {item.date}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* MODAL */}
      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/70 backdrop-blur-md z-50 flex items-center justify-center px-6"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9 }}
              className="max-w-lg w-full bg-[#071a21] border border-cyan-400/30 rounded-2xl p-6 relative"
            >
              <button
                onClick={() => setActive(null)}
                className="absolute top-4 right-4 text-gray-400 hover:text-gray-200"
              >
                <X size={18} />
              </button>

              <h2 className="text-[18px] font-medium text-gray-100 mb-3">
                {active.title}
              </h2>
              <p className="text-[13.5px] text-gray-400 leading-relaxed">
                {active.desc}
              </p>
              <div className="mt-4 text-[12px] text-cyan-300">
                {active.category} • {active.date}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
