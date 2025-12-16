import { motion } from "framer-motion";
import { Briefcase, Code, Smartphone, Palette, Users, Megaphone, Headset } from "lucide-react";
import { useState } from "react";

export default function Careers() {
  const [hoveredCard, setHoveredCard] = useState(null);

  const roles = [
    { title: "Software Engineering", icon: Code, desc: "Build scalable systems & cutting-edge platforms." },
    { title: "Mobile App Development", icon: Smartphone, desc: "High-performance Android & iOS development." },
    { title: "UI/UX & Branding", icon: Palette, desc: "Shape visuals, interfaces, and brand identity." },
    { title: "Marketing & Media", icon: Megaphone, desc: "Create campaigns, digital media & growth funnels." },
    { title: "Sales & Business Development", icon: Users, desc: "Lead acquisition, partnerships & enterprise sales." },
    { title: "Customer Support", icon: Headset, desc: "Deliver world-class customer experience." },
    { title: "Operations & HR", icon: Briefcase, desc: "Handle workforce, operations, and internal systems." }
  ];

  return (
    <section className="relative max-w-7xl mx-auto px-6 py-20 text-gray-200">

      {/* 🔥 BACKGROUND GRID ANIMATION */}
      <div className="absolute inset-0 pointer-events-none opacity-30">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(0,180,200,0.08),transparent_60%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(0,200,220,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,200,220,0.06)_1px,transparent_1px)] bg-[size:60px_60px]" />
      </div>

      {/* 🔥 PAGE HERO */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center mb-20"
      >
        <h1 className="text-[26px] md:text-[32px] font-semibold tracking-tight drop-shadow-[0_0_25px_#00c4d6]">
          Join the Future of Zentuerly
        </h1>

        <p className="text-gray-300 text-[14px] mt-4 max-w-2xl mx-auto leading-relaxed">
          Work on multi-brand innovations, next-gen platforms, real-world enterprise systems,  
          and accelerate your growth in a high-performance environment.
        </p>
      </motion.div>

      {/* 🔥 ROLES GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 relative z-10">
        {roles.map((role, idx) => {
          const Icon = role.icon;

          return (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.12 }}
              onMouseEnter={() => setHoveredCard(idx)}
              onMouseLeave={() => setHoveredCard(null)}
              className="relative group p-[2px] rounded-2xl bg-gradient-to-br from-[#0ea5a4]/40 to-transparent"
            >
              {/* Inner card */}
              <div className="relative rounded-2xl p-6 bg-[#04161f] border border-[#0ea5a4]/30 
                              shadow-[0_0_25px_rgba(0,200,220,0.12)] overflow-hidden">

                {/* 🔥 HOLOGRAM SHINE EFFECT */}
                <div className={`absolute inset-0 opacity-0 group-hover:opacity-20 transition-all duration-700
                                bg-gradient-to-br from-[#00d1e0]/20 to-transparent`} />

                {/* 🔥 LIGHT RAY SWEEP */}
                <div className="absolute inset-0 translate-x-[-100%] group-hover:translate-x-[100%] 
                                transition-transform duration-1000 
                                bg-gradient-to-r from-transparent via-[#00d4e4]/10 to-transparent rotate-6" />

                {/* Icon */}
                <div className="w-14 h-14 mb-4 rounded-xl bg-[#08303a] border border-[#0ea5a4]/40 
                                flex items-center justify-center text-[#9feff1] shadow-inner">
                  <Icon size={26} />
                </div>

                <h3 className="text-[15px] font-medium text-white drop-shadow">
                  {role.title}
                </h3>

                <p className="text-gray-400 text-[13.5px] mt-2 leading-relaxed">
                  {role.desc}
                </p>

                {/* Apply Button */}
                <button className="mt-5 px-5 py-2 text-[13px] rounded-lg font-medium 
                                   bg-gradient-to-r from-[#00c4d6] to-[#00a8c0] text-black 
                                   shadow-lg hover:shadow-[0_0_20px_#00c4d6] transition-all">
                  Apply Now
                </button>
              </div>

              {/* CARD GLOW HOVER OUTLINE */}
              {hoveredCard === idx && (
                <motion.div
                  layoutId="glow"
                  className="absolute inset-0 rounded-2xl border border-[#00e6f0]/60 shadow-[0_0_25px_#00e6f0]"
                />
              )}
            </motion.div>
          );
        })}
      </div>

      {/* 🔥 BOTTOM CTA */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.8 }}
        className="text-center mt-20"
      >
        <p className="text-gray-300 mb-5 text-[14px]">
          Didn’t find the role you're looking for?
        </p>

        <button className="px-6 py-3 rounded-xl text-[13px] bg-[#08303a] border border-[#0ea5a4] text-[#9feff1]
                           hover:bg-[#0a3b47] hover:border-[#14dce9] transition-all duration-300 shadow-md">
          Send Your Resume
        </button>
      </motion.div>
    </section>
  );
}
