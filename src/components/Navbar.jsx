import React from "react";
import { Link, NavLink } from "react-router-dom";

function NavItem({ to, children }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        "px-2 py-1 rounded transition-colors text-sm " +
        (isActive ? "text-white" : "text-gray-300 hover:text-white")
      }
    >
      {children}
    </NavLink>
  );
}

export default function Navbar() {
  const [open, setOpen] = React.useState(false);
  const [blogOpen, setBlogOpen] = React.useState(false);

  return (
    <header className="absolute top-0 left-0 w-full z-50">
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-16">
        {/* Left */}
        <Link to="/" className="flex items-center gap-3">
          <img src="/logo-temp.svg" alt="Zentuerly" className="h-9 w-auto" />
        </Link>

        {/* Center nav - desktop */}
        <nav className="hidden lg:flex items-center gap-6 mx-auto">
          <NavItem to="/">Home</NavItem>
          <NavItem to="/about">About</NavItem>
          <NavItem to="/partners">Our Partners</NavItem>

          {/* Blog dropdown */}
          <div className="relative">
          <NavLink
            to="/blog"
            onMouseEnter={() => setBlogOpen(true)}
            onMouseLeave={() => setBlogOpen(false)}
            className="px-2 py-1 rounded text-sm text-gray-300 hover:text-white flex items-center gap-2"
          >
          Blog
            <svg className="w-3 h-3" viewBox="0 0 24 24" fill="none">
            <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </NavLink>
            {blogOpen && (
              <div
                onMouseEnter={() => setBlogOpen(true)}
                onMouseLeave={() => setBlogOpen(false)}
                className="absolute right-0 mt-3 w-48 bg-[#031722] border border-[#08303a] rounded shadow-lg py-2"
              >
                <Link to="/announcements" className="block px-4 py-2 text-sm text-gray-300 hover:bg-[#042831]">Announcements</Link>
                <Link to="/events" className="block px-4 py-2 text-sm text-gray-300 hover:bg-[#042831]">Events</Link>
                <Link to="/future-vision" className="block px-4 py-2 text-sm text-gray-300 hover:bg-[#042831]">Future Vision & Project</Link>
                {/* <Link to="/projects" className="block px-4 py-2 text-sm text-gray-300 hover:bg-[#042831]">Projects</Link> */}
                <Link to="/reviews" className="block px-4 py-2 text-sm text-gray-300 hover:bg-[#042831]">Reviews</Link>
                <Link to="/clients" className="block px-4 py-2 text-sm text-gray-300 hover:bg-[#042831]">Client Partners</Link>
              </div>
            )}
          </div>
        </nav>

        {/* Right (desktop) */}
        <div className="hidden lg:flex items-center gap-3">
          <Link to="/login" className="px-4 py-2 rounded-full border border-[#0ea5a4] text-[#9feff1] text-sm">Log in</Link>
          <Link to="/careers" className="px-4 py-2 rounded-full bg-gradient-to-r from-[#00c4d6] to-[#00a8c0] text-black text-sm font-semibold">Try For Free</Link>
        </div>

        {/* Mobile toggle */}
        <div className="lg:hidden flex items-center">
          <button onClick={() => setOpen(!open)} className="p-2 rounded-md text-gray-300">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M4 6h16M4 12h16M4 18h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {open && (
        <div className="lg:hidden absolute top-16 left-0 right-0 bg-[#02121c]/95 backdrop-blur-md border-t border-[#082a2c] z-40">
          <div className="px-6 py-4 flex flex-col gap-2">
            <Link to="/" onClick={() => setOpen(false)} className="text-gray-200">Home</Link>
            <Link to="/about" onClick={() => setOpen(false)} className="text-gray-200">About</Link>
            <Link to="/partners" onClick={() => setOpen(false)} className="text-gray-200">Our Partners</Link>

            <div className="pt-2">
              <div className="text-gray-300 font-medium mb-2">Blog</div>
              <Link to="/announcements" onClick={() => setOpen(false)} className="block text-gray-200 pl-3 py-1">Announcements</Link>
              <Link to="/events" onClick={() => setOpen(false)} className="block text-gray-200 pl-3 py-1">Events</Link>
              <Link to="/future-vision" onClick={() => setOpen(false)} className="block text-gray-200 pl-3 py-1">Future Vision</Link>
              <Link to="/projects" onClick={() => setOpen(false)} className="block text-gray-200 pl-3 py-1">Projects</Link>
              <Link to="/reviews" onClick={() => setOpen(false)} className="block text-gray-200 pl-3 py-1">Reviews</Link>
              <Link to="/clients" onClick={() => setOpen(false)} className="block text-gray-200 pl-3 py-1">Client Partners</Link>
            </div>

            <Link to="/careers" onClick={() => setOpen(false)} className="text-gray-200">Careers</Link>
            <div className="flex gap-3 mt-3">
              <Link to="/login" onClick={() => setOpen(false)} className="px-3 py-2 rounded-full border border-[#0ea5a4] text-[#9feff1]">Log in</Link>
              <Link to="/careers" onClick={() => setOpen(false)} className="px-3 py-2 rounded-full bg-gradient-to-r from-[#00c4d6] to-[#00a8c0] text-black">Try For Free</Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
