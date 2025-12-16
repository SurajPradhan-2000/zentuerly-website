import React from "react";
import useScrollReveal from "../hooks/useScrollReveal";

const handle3DMove = (e) => {
  const card = e.currentTarget;
  const rect = card.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;

  const rotateX = ((y / rect.height) - 0.5) * -10;
  const rotateY = ((x / rect.width) - 0.5) * 10;

  card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  card.style.setProperty("--mx", `${(x / rect.width) * 100}%`);
  card.style.setProperty("--my", `${(y / rect.height) * 100}%`);
};

const reset3D = (e) => {
  e.currentTarget.style.transform = "rotateX(0deg) rotateY(0deg)";
};

export default function About() {
  const reveal = useScrollReveal();

  return (
    <section
      ref={reveal}
      className="relative w-full bg-[#020b11] text-gray-200 overflow-hidden"
    >
      {/* Leadership-style background glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_10%,rgba(0,196,214,0.10),transparent_50%)]" />

      <div className="relative max-w-6xl mx-auto px-6 py-16 space-y-10 scene-3d">

        {/* PANEL 1 */}
        <div
          className="panel-3d p-6"
          onMouseMove={handle3DMove}
          onMouseLeave={reset3D}
        >
          <div className="panel-content">
            <h1 className="text-lg font-semibold text-cyan-300">
              Zentuerly Pvt. Ltd.
            </h1>
            <p className="mt-2 text-sm text-gray-300 leading-relaxed max-w-3xl">
              Zentuerly is a technology-driven organization focused on building
              scalable, secure, and maintainable digital systems for
              long-term business operations.
            </p>
          </div>
        </div>

        {/* PANEL 2 */}
        <div
          className="panel-3d p-6"
          onMouseMove={handle3DMove}
          onMouseLeave={reset3D}
        >
          <div className="panel-content">
            <h2 className="text-sm font-medium text-gray-100">
              Engineering Focus
            </h2>
            <p className="mt-2 text-sm text-gray-400 leading-relaxed max-w-3xl">
              Our work emphasizes system clarity, predictable performance,
              and architectures that scale responsibly without unnecessary
              complexity.
            </p>
          </div>
        </div>

        {/* PANEL 3 */}
        <div
          className="panel-3d p-6"
          onMouseMove={handle3DMove}
          onMouseLeave={reset3D}
        >
          <div className="panel-content">
            <h2 className="text-sm font-medium text-gray-100">
              Operating Principles
            </h2>
            <ul className="mt-2 space-y-1 text-sm text-gray-400">
              <li>• Clear system boundaries</li>
              <li>• Long-term maintainability</li>
              <li>• Security-first architecture</li>
              <li>• Continuous optimization</li>
            </ul>
          </div>
        </div>

        {/* METRICS */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            ["50+", "Systems"],
            ["10+", "Clients"],
            ["5+", "Domains"],
            ["99.9%", "Uptime"],
          ].map(([v, l], i) => (
            <div
              key={i}
              className="panel-3d p-4 text-center"
              onMouseMove={handle3DMove}
              onMouseLeave={reset3D}
            >
              <div className="panel-content">
                <div className="text-base font-semibold text-cyan-300">
                  {v}
                </div>
                <div className="text-xs text-gray-500">
                  {l}
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
