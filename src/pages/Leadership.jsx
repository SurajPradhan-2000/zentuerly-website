import { motion } from "framer-motion";

const leaders = [
  {
    name: "Mr. [Director Name]",
    role: "Founder & Managing Director",
    desc:
      "Leads business strategy, product execution, and long-term organizational vision with a focus on sustainable growth.",
    img: "/leaders/director.jpg", // add real image later
    timeline: [
      "Founded Zentuerly",
      "Built multi-domain product ecosystem",
      "Scaled enterprise & SaaS initiatives",
    ],
  },
  {
    name: "Ms. [Co-Director Name]",
    role: "Director of Operations",
    desc:
      "Oversees operations, partnerships, and execution frameworks ensuring delivery excellence and scalability.",
    img: "/leaders/codirector.jpg",
    timeline: [
      "Operational leadership setup",
      "Strategic partnerships expansion",
      "Process & execution optimization",
    ],
  },
];

export default function Leadership() {
  return (
    <section className="relative bg-[#020b11] py-28 text-gray-200 overflow-hidden">
      {/* Background authority glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_10%,rgba(0,196,214,0.10),transparent_50%)]" />

      {/* Header */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 mb-20">
        <span className="text-[11px] tracking-[0.35em] uppercase text-cyan-400">
          Company Leadership
        </span>
        <h1 className="mt-3 text-[26px] font-semibold text-gray-100">
          Directors & Governance
        </h1>
        <p className="mt-4 max-w-3xl text-[14px] text-gray-400 leading-relaxed">
          Zentuerly is led by experienced directors committed to long-term value
          creation, strong governance, and disciplined execution.
        </p>
      </div>

      {/* Leadership Cards */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 grid gap-14">
        {leaders.map((leader, i) => (
          <motion.div
            key={leader.name}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: i * 0.2 }}
            className="group relative"
          >
            {/* Glow */}
            <div className="absolute inset-0 rounded-3xl bg-cyan-400/20 blur-2xl opacity-0 group-hover:opacity-100 transition" />

            {/* Card */}
            <div className="relative rounded-3xl bg-[#071a21]/85 backdrop-blur-xl border border-cyan-400/20 p-8 shadow-xl">
              <div className="grid md:grid-cols-[160px_1fr] gap-8 items-start">

                {/* Image */}
                <div className="relative">
                  <img
                    src={leader.img}
                    alt={leader.name}
                    className="
                      w-40 h-40 object-cover rounded-2xl
                      grayscale group-hover:grayscale-0
                      transition duration-700
                    "
                  />
                  <div className="absolute inset-0 rounded-2xl ring-1 ring-cyan-400/20" />
                </div>

                {/* Content */}
                <div>
                  {/* Signature-style animated name */}
                  <motion.h3
                    initial={{ width: 0 }}
                    whileInView={{ width: "fit-content" }}
                    transition={{ duration: 1 }}
                    className="
                      overflow-hidden whitespace-nowrap
                      text-[16px] font-medium text-gray-100
                      border-b border-cyan-400/40 pb-1
                    "
                  >
                    {leader.name}
                  </motion.h3>

                  <p className="mt-2 text-[13px] text-cyan-300">
                    {leader.role}
                  </p>

                  <p className="mt-4 text-[13.5px] text-gray-400 leading-relaxed">
                    {leader.desc}
                  </p>

                  {/* Timeline */}
                  <div className="mt-6 space-y-2">
                    {leader.timeline.map((point, idx) => (
                      <div key={idx} className="flex items-center gap-3">
                        <span className="w-2 h-2 rounded-full bg-cyan-400" />
                        <span className="text-[12.5px] text-gray-400">
                          {point}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Governance Section */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 mt-24">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="rounded-2xl bg-[#071a21]/80 border border-cyan-400/20 p-8 backdrop-blur-xl"
        >
          <h3 className="text-[15px] font-medium text-gray-100">
            Governance & Oversight
          </h3>
          <p className="mt-4 text-[13.5px] text-gray-400 leading-relaxed">
            Zentuerly follows disciplined governance practices, transparent
            decision-making, and ethical business standards to ensure trust,
            compliance, and long-term sustainability for partners and clients.
          </p>
        </motion.div>
      </div>

      {/* Bottom divider */}
      <div className="mt-20 flex justify-center">
        <div className="w-48 h-[1px] bg-gradient-to-r from-transparent via-cyan-400/40 to-transparent" />
      </div>
    </section>
  );
}
