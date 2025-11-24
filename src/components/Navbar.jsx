import React from 'react';

const Navbar = () => {
  return (
    <>
      {/* Top Contact Bar */}
      <div className="bg-[#003087] text-white text-xs md:text-sm">
        <div className="max-w-7xl mx-auto px-5 py-2 flex flex-col sm:flex-row justify-between items-center gap-3">
          <div className="flex flex-wrap gap-4 md:gap-6">
            <div className="flex items-center gap-2">
              <svg className="w-4 h-4 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              <span> <a href="tel:+917505266931">+91 75052 66931</a></span>
            </div>
            <div className="flex items-center gap-2">
              <svg className="w-4 h-4 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5-1.207" />
              </svg>
              <span><a href="mailto:info@lpipharma.com">info@lpipharma.com</a></span>
            </div>
          </div>
          <div className="text-cyan-300 text-xs">
            Mon - Sat: 9:00 AM - 6:00 PM
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <nav className="bg-white shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-5 py-4 flex justify-between items-center">
          {/* Logo */}
          <div className="text-2xl md:text-3xl font-bold">
            <span className="text-[#003087]">LPI</span>
            <span className="text-cyan-500"> Pharma</span>
          </div>

          {/* Desktop Menu */}
          <ul className="hidden lg:flex items-center gap-8 text-gray-700 font-medium">
            <li><a href="#" className="hover:text-[#003087] transition">Home</a></li>
            <li><a href="#" className="hover:text-[#003087] transition">About Us</a></li>
            <li><a href="#" className="hover:text-[#003087] transition">Our Innovations</a></li>
            <li><a href="#" className="hover:text-[#003087] transition">Team</a></li>
            <li><a href="#" className="hover:text-[#003087] transition">Become Partner / Distributors</a></li>
            <li><a href="#" className="hover:text-[#003087] transition">Disease & Cure</a></li>
            <li><a href="#" className="hover:text-[#003087] transition">Contact Us</a></li>
          </ul>

          {/* Mobile Menu Button (optional - add your own toggle logic) */}
          <button className="lg:hidden text-[#003087]">
            <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </nav>
    </>
  );
};

export default Navbar;