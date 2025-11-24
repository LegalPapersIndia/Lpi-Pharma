import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-white border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-6 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">

          {/* Company Logo & About */}
          <div className="lg:col-span-2">
            <h2 className="text-3xl font-bold mb-5">
              <span className="text-[#003087]">LPI</span>
              <span className="text-cyan-500"> Pharma</span>
            </h2>
            <p className="text-gray-600 leading-relaxed max-w-md">
              Pioneering innovative healthcare solutions with cutting-edge research and patient-first approach. 
              Committed to improving lives through science and care.
            </p>
            <div className="flex gap-4 mt-6">
              <a href="#" className="w-10 h-10 rounded-full bg-gray-100 hover:bg-[#003087] text-gray-600 hover:text-white flex items-center justify-center transition">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.557 2.212 9.054 0 14.002-7.496 14.002-14.002 0-.213 0-.425-.014-.636.962-.695 1.797-1.562 2.457-2.549z"/></svg>
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-100 hover:bg-[#003087] text-gray-600 hover:text-white flex items-center justify-center transition">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.76 0-5 2.24-5 5v14c0 2.76 2.24 5 5 5h14c2.76 0 5-2.24 5-5v-14c0-2.76-2.24-5-5-5zm-11 19h-3v-10h3v10zm-1.5-11.38c-.97 0-1.75-.79-1.75-1.75s.78-1.75 1.75-1.75 1.75.79 1.75 1.75-.78 1.75-1.75 1.75zm13.5 11.38h-3v-5.5c0-1.31-.03-3-1.83-3-1.83 0-2.11 1.43-2.11 2.9v5.6h-3v-10h2.88v1.37h.04c.4-.76 1.38-1.56 2.84-1.56 3.04 0 3.58 2 3.58 4.59v5.6z"/></svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-5">Quick Links</h3>
            <ul className="space-y-3 text-gray-600">
              <li><a href="#" className="hover:text-[#003087] transition">About Us</a></li>
              <li><a href="#" className="hover:text-[#003087] transition">Our Innovations</a></li>
              <li><a href="#" className="hover:text-[#003087] transition">Research Pipeline</a></li>
              <li><a href="#" className="hover:text-[#003087] transition">Careers</a></li>
              <li><a href="#" className="hover:text-[#003087] transition">Investor Relations</a></li>
            </ul>
          </div>

          {/* Solutions */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-5">Solutions</h3>
            <ul className="space-y-3 text-gray-600">
              <li><a href="#" className="hover:text-[#003087] transition">Disease & Cure</a></li>
              <li><a href="#" className="hover:text-[#003087] transition">Therapeutic Areas</a></li>
              <li><a href="#" className="hover:text-[#003087] transition">Patient Support</a></li>
              <li><a href="#" className="hover:text-[#003087] transition">Clinical Trials</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-5">Get in Touch</h3>
            <ul className="space-y-4 text-gray-600">
              <li className="flex items-start gap-3">
                <svg className="w-5 h-5 text-cyan-500 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
                <span>F-2 , Sector-8 , Noida , Uttar Pradesh , India </span>
              </li>
              <li className="flex items-center gap-3">
                <svg className="w-5 h-5 text-cyan-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>
                <span> <a href="tel:+917505266931">+91 75052 66931</a></span>
              </li>
              <li className="flex items-center gap-3">
                <svg className="w-5 h-5 text-cyan-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5-1.207"/></svg>
                <span>info@lpipharma.com</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-gray-200 text-center text-gray-500 text-sm">
          <p>© 2025 <a href="https://www.legalpapersindia.com/" className='text-blue-800'>LPI Pharma</a>. All rights reserved. | Made with ❤️ for better health</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;