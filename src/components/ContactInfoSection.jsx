import React from "react";
import { Mail, Phone, MapPin } from "lucide-react";

export default function ContactInfoSection() {
  return (
    <section className="relative w-full bg-[#020b11] py-20 px-6 text-gray-300 border-t border-[#0b3a3f]/40 overflow-hidden">
      
      {/* Leadership-style background glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_10%,rgba(0,196,214,0.10),transparent_50%)]" />

      <div className="relative max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-start">

        {/* LEFT — COMPANY INFO */}
        <div>
          <h2 className="text-3xl font-bold text-white mb-6">Get in Touch</h2>
          <p className="text-gray-400 mb-8">
            We’re here to help you with product development, partnerships, and enterprise
            solutions. Reach out anytime — our team responds within 24 hours.
          </p>

          <div className="space-y-5">
            <div className="flex items-center gap-4">
              <Mail className="text-[#00e6e6]" size={24} />
              <span className="text-gray-300">contact@zentuerly.com</span>
            </div>

            <div className="flex items-center gap-4">
              <Phone className="text-[#00e6e6]" size={24} />
              <span className="text-gray-300">+91 98765 43210</span>
            </div>

            <div className="flex items-center gap-4">
              <MapPin className="text-[#00e6e6]" size={24} />
              <span className="text-gray-300">
                Bengaluru, Karnataka, India
              </span>
            </div>
          </div>
        </div>

        {/* RIGHT — CONTACT FORM */}
        <div className="bg-[#062a2f]/40 p-8 rounded-2xl border border-[#0ea5a4]/30 shadow-lg shadow-[#062a2f]/40">
          <h3 className="text-xl font-semibold text-white mb-6">
            Send us a message
          </h3>

          <form className="space-y-5">
            <input
              type="text"
              placeholder="Your Name"
              className="w-full p-3 rounded-lg bg-[#0a2e33] border border-[#0ea5a4]/30 text-gray-200"
            />

            <input
              type="email"
              placeholder="Email Address"
              className="w-full p-3 rounded-lg bg-[#0a2e33] border border-[#0ea5a4]/30 text-gray-200"
            />

            <textarea
              placeholder="Your Message"
              rows="4"
              className="w-full p-3 rounded-lg bg-[#0a2e33] border border-[#0ea5a4]/30 text-gray-200"
            ></textarea>

            <button
              type="submit"
              className="w-full py-3 rounded-full bg-gradient-to-br from-[#00c4d6] to-[#0098a3] text-[#002b33] font-semibold shadow-lg hover:opacity-95 transition"
            >
              Send Message
            </button>
          </form>
        </div>

      </div>
    </section>
  );
}
