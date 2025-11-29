// pages/ContactUs.jsx
import React from 'react';

const ContactUsPage = () => {
  return (
    <>
      {/* Hero Section */}
      <section className="relative h-screen bg-gradient-to-br from-[#003087] via-blue-900 to-cyan-800 text-white flex items-center overflow-hidden">
        <div className="absolute inset-0 bg-black/60"></div>
        <div className="relative max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-6xl md:text-8xl font-black mb-8 leading-tight">
            We’re Here for You
            <span className="block text-cyan-300 text-5xl md:text-7xl mt-4">24 Hours a Day</span>
          </h1>
          <p className="text-2xl md:text-4xl font-light opacity-90 max-w-5xl mx-auto">
            Whether you're a patient, doctor, distributor, or investor — 
            <span className="font-bold text-cyan-300"> your voice matters</span>
          </p>
        </div>
      </section>

      {/* Contact Info + Form + Map */}
      <section className="py-28 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-black text-gray-900 mb-6">
              Get in Touch with <span className="text-cyan-500">LPI Pharma</span>
            </h2>
            <p className="text-xl md:text-2xl text-gray-600 max-w-4xl mx-auto">
              Our team responds within <span className="font-bold text-[#003087]">4 hours</span> during business days
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Left: Contact Details */}
            <div className="space-y-12">
              {/* Corporate Headquarters */}
              <div className="bg-gradient-to-br from-gray-50 to-white rounded-3xl p-10 shadow-xl border border-gray-100">
                <h3 className="text-3xl font-black text-[#003087] mb-6">Corporate Headquarters</h3>
                <div className="space-y-6 text-lg text-gray-700">
                  <div className="flex gap-4">
                    <svg className="w-7 h-7 text-cyan-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                    </svg>
                    <div>
                      <p className="font-bold">LPI Pharma Limited</p>
                      <p>F-2 , Sector-8 , <br /> Noida , 201014<br />Uttar Pradesh, India</p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <svg className="w-7 h-7 text-cyan-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                    <div>
                      <p className="font-bold">Phone</p>
                      <a href="tel:+917926842100" className="text-[#003087] font-bold hover:text-cyan-600">+91 75052 66931</a><br />
                      <a href="tel:+917505266931" className="text-[#003087] font-bold hover:text-cyan-600">+91 75052 66931</a> (WhatsApp)
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <svg className="w-7 h-7 text-cyan-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                    <div>
                      <p className="font-bold">Email</p>
                      <a href="mailto:info@lpipharma.com" className="text-[#003087] font-bold hover:text-cyan-600">info@lpipharma.com</a><br />
                      <a href="mailto:partnership@lpipharma.com" className="text-[#003087] font-bold hover:text-cyan-600">partnership@lpipharma.com</a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Department-wise Contacts */}
              <div className="bg-gradient-to-br from-cyan-50 to-white rounded-3xl p-10 shadow-xl border border-cyan-100">
                <h3 className="text-3xl font-black text-[#003087] mb-8">Department Contacts</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-gray-700">
                  {[
                    { dept: "International Business", email: "export@lpipharma.com" },
                    { dept: "Distributor Inquiries", email: "partnership@lpipharma.com" },
                    { dept: "Medical Information", email: "medical@lpipharma.com" },
                    { dept: "Patient Assistance", email: "care@lpipharma.com" },
                    { dept: "Investor Relations", email: "ir@lpipharma.com" },
                    { dept: "Media & PR", email: "press@lpipharma.com" },
                  ].map((item) => (
                    <div key={item.dept} className="bg-white rounded-2xl p-5 shadow-md hover:shadow-lg transition">
                      <p className="font-bold text-[#003087]">{item.dept}</p>
                      <a href={`mailto:${item.email}`} className="text-cyan-600 hover:underline">{item.email}</a>
                    </div>
                  ))}
                </div>
              </div>

              {/* Working Hours */}
              <div className="text-center bg-gradient-to-r from-[#003087] to-cyan-700 text-white rounded-3xl p-10">
                <h3 className="text-2xl font-black mb-4">We Work 24×7 for Patients</h3>
                <p className="text-xl opacity-90">
                  Office: Monday – Saturday | 9:30 AM – 6:30 PM IST<br />
                  Emergency Medical Support: <span className="font-bold">24 Hours</span>
                </p>
              </div>
            </div>

            {/* Right: Contact Form + Map */}
            <div className="space-y-12">
              {/* Contact Form */}
              <div className="bg-gradient-to-br from-gray-50 to-white rounded-3xl shadow-2xl p-10 border border-gray-100">
                <h3 className="text-3xl font-black text-[#003087] mb-8 text-center">Send Us a Message</h3>
                <form className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <input type="text" placeholder="Full Name *" required className="w-full px-6 py-5 border border-gray-300 rounded-xl focus:border-cyan-500 focus:outline-none transition text-lg" />
                    <input type="email" placeholder="Email Address *" required className="w-full px-6 py-5 border border-gray-300 rounded-xl focus:border-cyan-500 focus:outline-none transition text-lg" />
                    <input type="tel" placeholder="Phone / WhatsApp" className="w-full px-6 py-5 border border-gray-300 rounded-xl focus:border-cyan-500 focus:outline-none transition text-lg" />
                    <input type="text" placeholder="Subject *" required className="w-full px-6 py-5 border border-gray-300 rounded-xl focus:border-cyan-500 focus:outline-none transition text-lg" />
                  </div>
                  <textarea rows={6} placeholder="Your Message *" required className="w-full px-6 py-5 border border-gray-300 rounded-xl focus:border-cyan-500 focus:outline-none transition resize-none text-lg"></textarea>
                  <button type="submit" className="w-full bg-gradient-to-r from-[#003087] to-cyan-600 hover:from-cyan-600 hover:to-blue-700 text-white font-black text-xl py-6 rounded-xl transition shadow-xl hover:shadow-2xl transform hover:-translate-y-1">
                    Send Message →
                  </button>
                </form>
              </div>

              {/* Google Map */}
              <div className="rounded-3xl overflow-hidden shadow-2xl border border-gray-200">
                <iframe
                  title="LPI Pharma Location"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3672.945391889278!2d72.418552!3d22.927389!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395e4f3e1c4b8b4d%3A0x8f8f8f8f8f8f8f8f!2sChangodar%2C%20Ahmedabad!5e0!3m2!1sen!2sin!4v1734000000000"
                  width="100%"
                  height="400"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final Emotional Close */}
      <section className="py-28 bg-gradient-to-r from-[#003087] to-cyan-700 text-white text-center">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-5xl md:text-7xl font-black mb-10">
            Every Message Matters
          </h2>
          <p className="text-3xl md:text-5xl font-light opacity-90">
            Because behind every inquiry is a patient waiting for hope.
          </p>
          <p className="text-2xl mt-12 opacity-80 leading-relaxed">
            At LPI Pharma, we don’t just respond.<br />
            <span className="text-cyan-300 font-bold text-4xl">We care.</span>
          </p>
        </div>
      </section>
    </>
  );
};

export default ContactUsPage;