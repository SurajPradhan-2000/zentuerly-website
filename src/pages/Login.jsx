import React from "react";
import useScrollReveal from "../hooks/useScrollReveal";

export default function Login() {
  const reveal = useScrollReveal();

  return (
    <section
      ref={reveal}
      className="min-h-screen flex items-center justify-center px-6 py-20 
                 bg-gradient-to-b from-[#041d21] via-[#02121c] to-[#030b27]"
    >
      <div
        className="
          card-glow
          w-full max-w-lg
          bg-[#062a2f]/40 
          backdrop-blur-xl
          p-10 
          rounded-3xl 
          border border-[#0ea5a4]/30 
          shadow-xl shadow-[#062a2f]/50
        "
      >
        {/* Title */}
        <h1 className="text-4xl font-bold text-cyan-300 text-center mb-2">
          Welcome Back
        </h1>
        <p className="text-gray-400 text-center mb-8 text-sm">
          Login to access your dashboard, projects and partnership resources.
        </p>

        {/* LOGIN FORM */}
        <form className="space-y-6">

          <div>
            <label className="block mb-2 text-gray-300 font-medium">Email Address</label>
            <input
              type="email"
              placeholder="yourname@example.com"
              className="
                w-full p-3 rounded-lg 
                bg-[#0a2e33] 
                border border-[#0ea5a4]/30 
                text-gray-200 
                placeholder-gray-500
                focus:outline-none focus:border-cyan-400/60
              "
            />
          </div>

          <div>
            <label className="block mb-2 text-gray-300 font-medium">Password</label>
            <input
              type="password"
              placeholder="••••••••"
              className="
                w-full p-3 rounded-lg 
                bg-[#0a2e33] 
                border border-[#0ea5a4]/30 
                text-gray-200 
                placeholder-gray-500
                focus:outline-none focus:border-cyan-400/60
              "
            />
          </div>

          {/* Remember me + Forgot password */}
          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center gap-2 text-gray-300 cursor-pointer">
              <input type="checkbox" className="accent-cyan-400" />
              Remember me
            </label>

            <span className="text-cyan-300 hover:underline cursor-pointer">
              Forgot password?
            </span>
          </div>

          {/* Button */}
          <button
            type="submit"
            className="
              w-full py-3 rounded-full 
              bg-gradient-to-br from-[#00c4d6] to-[#0098a3] 
              text-[#002b33] 
              font-semibold 
              shadow-lg 
              hover:opacity-95 
              transition 
            "
          >
            Login
          </button>
        </form>

        {/* Divider */}
        <div className="flex items-center gap-4 my-8">
          <div className="flex-1 h-px bg-[#0ea5a4]/20"></div>
          <span className="text-gray-400 text-sm">OR</span>
          <div className="flex-1 h-px bg-[#0ea5a4]/20"></div>
        </div>

        {/* SOCIAL LOGIN */}
        <div className="space-y-3">
          <button
            className="
              w-full p-3 rounded-lg 
              bg-[#0a2e33]
              border border-[#0ea5a4]/30 
              text-gray-200 
              hover:bg-[#0ea5a4]/20 
              transition
            "
          >
            Continue with Google
          </button>

          <button
            className="
              w-full p-3 rounded-lg 
              bg-[#0a2e33]
              border border-[#0ea5a4]/30 
              text-gray-200 
              hover:bg-[#0ea5a4]/20 
              transition
            "
          >
            Continue with GitHub
          </button>

          <button
            className="
              w-full p-3 rounded-lg 
              bg-[#0a2e33]
              border border-[#0ea5a4]/30 
              text-gray-200 
              hover:bg-[#0ea5a4]/20 
              transition
            "
          >
            Continue with Microsoft
          </button>
        </div>

        {/* Bottom Links */}
        <p className="text-center text-gray-400 mt-6 text-sm">
          Don’t have an account?{" "}
          <span className="text-cyan-300 hover:underline cursor-pointer">
            Create one
          </span>
        </p>
      </div>
    </section>
  );
}
