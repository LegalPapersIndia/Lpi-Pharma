// components/Footer.jsx
import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-50 border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">

          {/* Company Info & Logo */}
          <div className="lg:col-span-1">
            <Link to="/" className="inline-block mb-6">
              <h2 className="text-4xl font-black tracking-tight">
                <span className="text-[#003087]">LPI</span>
                <span className="text-cyan-500"> Pharma</span>
              </h2>
            </Link>
            <p className="text-gray-600 leading-relaxed max-w-xs">
              Pioneering tomorrow’s medicines today through breakthrough science, 
              affordable innovation, and unwavering commitment to patient care.
            </p>

            {/* Social Media */}
            <div className="flex gap-4 mt-8">
              <a 
                href="https://twitter.com/lpipharma" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-full bg-white shadow-md hover:shadow-xl flex items-center justify-center text-[#003087] hover:bg-[#003087] hover:text-white transition-all duration-300 transform hover:-translate-y-1"
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
              </a>
              <a 
                href="https://linkedin.com/company/lpi-pharma" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-full bg-white shadow-md hover:shadow-xl flex items-center justify-center text-[#003087] hover:bg-[#003087] hover:text-white transition-all duration-300 transform hover:-translate-y-1"
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                </svg>
              </a>
              <a 
                href="https://youtube.com/@lpipharma" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-full bg-white shadow-md hover:shadow-xl flex items-center justify-center text-[#003087] hover:bg-[#003087] hover:text-white transition-all duration-300 transform hover:-translate-y-1"
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.75 15.02l-.001-6.04 6.02 3.02-6.019 3.02z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-xl text-gray-900 mb-6">Quick Links</h3>
            <ul className="space-y-4 text-gray-600">
              <li><Link to="/" className="hover:text-[#003087] font-medium transition">Home</Link></li>
              <li><Link to="/about" className="hover:text-[#003087] font-medium transition">About Us</Link></li>
              <li><Link to="/innovations" className="hover:text-[#003087] font-medium transition">Our Innovations</Link></li>
              <li><Link to="/team" className="hover:text-[#003087] font-medium transition">Leadership Team</Link></li>
              <li><Link to="/become-distributor" className="hover:text-[#003087] font-medium transition">Become a Partner</Link></li>
              <li><Link to="/contact" className="hover:text-[#003087] font-medium transition">Contact Us</Link></li>
            </ul>
          </div>

          {/* Solutions & Focus */}
          <div>
            <h3 className="font-bold text-xl text-gray-900 mb-6">Solutions</h3>
            <ul className="space-y-4 text-gray-600">
              <li><Link to="/disease-cure" className="hover:text-[#003087] font-medium transition">Disease & Cure</Link></li>
              <li><Link to="/innovations" className="hover:text-[#003087] font-medium transition">Therapeutic Areas</Link></li>
              <li><Link to="/innovations" className="hover:text-[#003087] font-medium transition">Research Pipeline</Link></li>
              <li><Link to="/contact" className="hover:text-[#003087] font-medium transition">Patient Assistance (LPI Cares)</Link></li>
              <li><Link to="/contact" className="hover:text-[#003087] font-medium transition">Medical Information</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-bold text-xl text-gray-900 mb-6">Get in Touch</h3>
            <ul className="space-y-5 text-gray-600">
              <li className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-cyan-100 flex items-center justify-center flex-shrink-0">
                  <svg className="w-5 h-5 text-cyan-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
                  </svg>
                </div>
                <div>
                  <p className="font-semibold text-gray-800">Corporate Office</p>
                  <p className="text-sm">F-2, Sector-8, Noida<br />Uttar Pradesh 201301, India</p>
                </div>
              </li>
              <li className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-cyan-100 flex items-center justify-center">
                  <svg className="w-5 h-5 text-cyan-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/>
                  </svg>
                </div>
                <a href="tel:+917505266931" className="font-semibold text-[#003087] hover:text-cyan-600">+91 75052 66931</a>
              </li>
              <li className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-cyan-100 flex items-center justify-center">
                  <svg className="w-5 h-5 text-cyan-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
                  </svg>
                </div>
                <a href="mailto:info@lpipharma.com" className="font-semibold text-[#003087] hover:text-cyan-600">info@lpipharma.com</a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-10 border-t border-gray-300 text-center">
          <p className="text-gray-600 text-sm">
            © {currentYear} <span className="font-bold text-[#003087]"> <a href="https://www.legalpapersindia.com/"> LPI </a>  </span>. All rights reserved.
          </p>
          <p className="text-gray-500 text-xs mt-3">
            Made with <span className="text-red-500">❤️</span> in India for global healthcare
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;