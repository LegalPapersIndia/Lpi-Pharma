// components/Navbar.jsx
import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const isActive = (path) => location.pathname === path;

  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'Our Innovations', path: '/innovations' },
    { name: 'Team', path: '/team' },
    { name: 'Become Partner / Distributors', path: '/become-distributor' },
    { name: 'Disease & Cure', path: '/disease-cure' },
    { name: 'Contact Us', path: '/contact' },
  ];

  return (
    <>
      {/* Top Contact Bar — remains mostly unchanged */}
      <div className="bg-[#003087] text-white text-xs sm:text-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2 flex flex-col sm:flex-row justify-between items-center gap-3">
          <div className="flex flex-wrap justify-center sm:justify-start gap-4 sm:gap-6">
            <div className="flex items-center gap-2">
              <svg className="w-4 h-4 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              <a href="tel:+917505266931" className="hover:text-cyan-300 transition-colors">
                +91 75052 66931
              </a>
            </div>
            <div className="flex items-center gap-2">
              <svg className="w-4 h-4 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5-1.207" />
              </svg>
              <a href="mailto:info@lpipharma.com" className="hover:text-cyan-300 transition-colors">
                info@lpipharma.com
              </a>
            </div>
          </div>
          <div className="text-cyan-300 text-xs whitespace-nowrap">
            Mon - Sat: 9:00 AM - 6:00 PM
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <nav className="bg-white shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex justify-between items-center py-4">
            {/* Logo */}
            <Link to="/" className="text-2xl sm:text-3xl font-bold flex-shrink-0">
              <span className="text-[#003087]">LPI</span>
              <span className="text-cyan-500"> Pharma</span>
            </Link>

            {/* Desktop Menu */}
            <ul className="hidden lg:flex items-center gap-7 xl:gap-9 text-gray-700 font-medium">
              {navItems.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className={`hover:text-[#003087] transition-all duration-200 ${
                      isActive(item.path)
                        ? 'text-[#003087] font-bold underline decoration-2 underline-offset-8 decoration-cyan-500'
                        : ''
                    }`}
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>

            {/* Mobile Hamburger Button */}
            <button
              className="lg:hidden text-[#003087] focus:outline-none"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle mobile menu"
            >
              <div className="w-8 h-8 flex items-center justify-center">
                <div className="relative w-7 h-7">
                  {/* Animated Hamburger / X */}
                  <span
                    className={`absolute top-1/2 left-0 w-full h-0.5 bg-[#003087] rounded-full transition-all duration-300 ease-in-out ${
                      isMobileMenuOpen ? 'rotate-45 translate-y-0' : '-translate-y-2.5'
                    }`}
                  />
                  <span
                    className={`absolute top-1/2 left-0 w-full h-0.5 bg-[#003087] rounded-full transition-all duration-300 ease-in-out ${
                      isMobileMenuOpen ? 'opacity-0 scale-75' : 'opacity-100'
                    }`}
                  />
                  <span
                    className={`absolute top-1/2 left-0 w-full h-0.5 bg-[#003087] rounded-full transition-all duration-300 ease-in-out ${
                      isMobileMenuOpen ? '-rotate-45 translate-y-0' : 'translate-y-2.5'
                    }`}
                  />
                </div>
              </div>
            </button>
          </div>
        </div>

        {/* Mobile Menu - Slide from right */}
        <div
          className={`lg:hidden fixed inset-y-0 right-0 z-40 w-4/5 max-w-sm bg-white shadow-2xl transform transition-transform duration-500 ease-in-out ${
            isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          {/* Optional overlay when menu is open */}
          {isMobileMenuOpen && (
            <div
              className="fixed inset-0 bg-black/40 z-30 lg:hidden"
              onClick={() => setIsMobileMenuOpen(false)}
              aria-hidden="true"
            />
          )}

          <div className="relative h-full flex flex-col pt-16 px-6">
            {/* Close button (optional) */}
            <button
              className="absolute top-5 right-6 text-gray-500 hover:text-[#003087]"
              onClick={() => setIsMobileMenuOpen(false)}
              aria-label="Close menu"
            >
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            <ul className="flex flex-col gap-6 text-lg font-medium text-gray-800">
              {navItems.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className={`block py-3 px-4 rounded-lg transition-colors duration-200 hover:bg-cyan-50 hover:text-[#003087] ${
                      isActive(item.path)
                        ? 'bg-cyan-50 text-[#003087] font-semibold'
                        : ''
                    }`}
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>

            {/* Optional extra mobile info */}
            <div className="mt-auto pb-10 text-sm text-gray-500 border-t pt-6">
              <p>Mon - Sat: 9:00 AM - 6:00 PM</p>
              <p className="mt-2">
                <a href="tel:+917505266931" className="hover:text-[#003087]">
                  +91 75052 66931
                </a>
              </p>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;