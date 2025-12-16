import React from "react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="mt-16 bg-transparent py-10">
      <div className="max-w-7xl mx-auto px-6 text-gray-300">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div>
            <h4 className="text-white font-semibold mb-2">Zentuerly</h4>
            <p className="text-sm text-gray-400">Clarity · Execution · Measurable Impact</p>
          </div>

          <div>
            <h5 className="text-sm text-gray-300 font-medium mb-2">Company</h5>
            <ul className="space-y-1 text-sm">
              <li><Link to="/about" className="text-gray-400 hover:text-white">About</Link></li>
              <li><Link to="/sub-brands" className="text-gray-400 hover:text-white">Sub-Brands</Link></li>
              <li><Link to="/leadership" className="text-gray-400 hover:text-white">Leadership</Link></li>
              {/* <li><Link to="/news" className="text-gray-400 hover:text-white">News</Link></li> */}
            </ul>
          </div>

          <div>
            <h5 className="text-sm text-gray-300 font-medium mb-2">Resources</h5>
            <ul className="space-y-1 text-sm">
              <li><Link to="/partners" className="text-gray-400 hover:text-white">Our Partners</Link></li>
              <li><Link to="/reviews" className="text-gray-400 hover:text-white">Reviews</Link></li>
              <li><Link to="/clients" className="text-gray-400 hover:text-white">Client Partners</Link></li>
            </ul>
          </div>

          <div>
            <h5 className="text-sm text-gray-300 font-medium mb-2">Careers</h5>
            <ul className="space-y-1 text-sm">
              <li><Link to="/careers" className="text-gray-400 hover:text-white">Open Roles</Link></li>
              <li><Link to="/login" className="text-gray-400 hover:text-white">Contact</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-[#07232a] mt-8 pt-6 text-center text-sm text-gray-500">
          © {new Date().getFullYear()} Zentuerly Pvt. Ltd. • Trusted by thousands of companies
        </div>
      </div>
    </footer>
  );
}
