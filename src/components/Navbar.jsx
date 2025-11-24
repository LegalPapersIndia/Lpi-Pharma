// components/Navbar.jsx
import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const location = useLocation(); // To highlight active link

  const isActive = (path) => location.pathname === path;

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
              <a href="tel:+917505266931" className="hover:text-cyan-300">+91 75052 66931</a>
            </div>
            <div className="flex items-center gap-2">
              <svg className="w-4 h-4 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5-1.207" />
              </svg>
              <a href="mailto:info@lpipharma.com" className="hover:text-cyan-300">info@lpipharma.com</a>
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
          <Link to="/" className="text-2xl md:text-3xl font-bold">
            <span className="text-[#003087]">LPI</span>
            <span className="text-cyan-500"> Pharma</span>
          </Link>

          {/* Desktop Menu */}
          <ul className="hidden lg:flex items-center gap-8 text-gray-700 font-medium">
            <li>
              <Link 
                to="/" 
                className={`hover:text-[#003087] transition ${isActive('/') ? 'text-[#003087] font-bold underline decoration-2 underline-offset-8 decoration-cyan-500' : ''}`}
              >
                Home
              </Link>
            </li>
            <li>
              <Link 
                to="/about" 
                className={`hover:text-[#003087] transition ${isActive('/about') ? 'text-[#003087] font-bold underline decoration-2 underline-offset-8 decoration-cyan-500' : ''}`}
              >
                About Us
              </Link>
            </li>
            <li>
              <Link 
                to="/innovations" 
                className={`hover:text-[#003087] transition ${isActive('/innovations') ? 'text-[#003087] font-bold underline decoration-2 underline-offset-8 decoration-cyan-500' : ''}`}
              >
                Our Innovations
              </Link>
            </li>
            <li>
              <Link 
                to="/team" 
                className={`hover:text-[#003087] transition ${isActive('/team') ? 'text-[#003087] font-bold underline decoration-2 underline-offset-8 decoration-cyan-500' : ''}`}
              >
                Team
              </Link>
            </li>
            <li>
              <Link 
                to="/become-distributor" 
                className={`hover:text-[#003087] transition ${isActive('/become-distributor') ? 'text-[#003087] font-bold underline decoration-2 underline-offset-8 decoration-cyan-500' : ''}`}
              >
                Become Partner / Distributors
              </Link>
            </li>
            <li>
              <Link 
                to="/disease-cure" 
                className={`hover:text-[#003087] transition ${isActive('/disease-cure') ? 'text-[#003087] font-bold underline decoration-2 underline-offset-8 decoration-cyan-500' : ''}`}
              >
                Disease & Cure
              </Link>
            </li>
            <li>
              <Link 
                to="/contact" 
                className={`hover:text-[#003087] transition ${isActive('/contact') ? 'text-[#003087] font-bold underline decoration-2 underline-offset-8 decoration-cyan-500' : ''}`}
              >
                Contact Us
              </Link>
            </li>
          </ul>

          {/* Mobile Menu Button */}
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