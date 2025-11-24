// components/BecomeDistributor.jsx
import React from 'react';

const BecomeDistributor = () => {
  return (
    <section className="py-24 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        {/* Main Heading */}
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Join Hands with <span className="text-cyan-500">LPI Pharma</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-4xl mx-auto">
            Become our authorized distributor or business partner and grow with India’s fastest-growing 
            research-driven pharmaceutical company
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left: Benefits & Trust */}
          <div className="space-y-10">
            <h3 className="text-3xl font-bold text-[#003087]">
              Why Partner with LPI Pharma?
            </h3>

            <div className="space-y-8">
              {[
                { icon: "High-Demand Portfolio", text: "200+ WHO-GMP certified molecules across Oncology, Cardiology, Neurology, Diabetes & Critical Care" },
                { icon: "Lucrative Margins", text: "Best-in-industry profit margins with timely incentives & bonus schemes" },
                { icon: "Marketing Support", text: "Free visual aids, LBLs, catch covers, doctor gifts, CME sponsorships & digital campaigns" },
                { icon: "Timely Supply", text: "99.9% order fulfillment rate | Pan-India temperature-controlled logistics" },
                { icon: "Training & Support", text: "Regular product training, MR bag support & field force assistance" },
                { icon: "Exclusive Rights", text: "District / State-level monopoly available for serious partners" }
              ].map((benefit, i) => (
                <div key={i} className="flex gap-5 group">
                  <div className="flex-shrink-0 w-14 h-14 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-2xl flex items-center justify-center text-white text-2xl shadow-lg group-hover:scale-110 transition">
                    Check
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 text-lg">{benefit.icon}</h4>
                    <p className="text-gray-600 mt-1">{benefit.text}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Trust Badges */}
            <div className="flex flex-wrap gap-6 mt-12">
              {["USFDA Approved", "EMA Approved", "WHO-GMP", "EU-GMP", "ISO 9001:2015", "GLP Certified Labs"].map((badge) => (
                <div key={badge} className="bg-white px-5 py-3 rounded-full shadow-md border border-gray-200 text-sm font-semibold text-[#003087]">
                  {badge}
                </div>
              ))}
            </div>
          </div>

          {/* Right: Form */}
          <div className="bg-white rounded-3xl shadow-2xl p-10 border border-gray-100">
            <h3 className="text-3xl font-bold text-[#003087] mb-8 text-center">
              Start Your Partnership Journey Today
            </h3>

            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <input type="text" placeholder="Full Name *" className="w-full px-5 py-4 border border-gray-300 rounded-xl focus:outline-none focus:border-cyan-500 transition" required />
                <input type="text" placeholder="Company / Firm Name *" className="w-full px-5 py-4 border border-gray-300 rounded-xl focus:outline-none focus:border-cyan-500 transition" required />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <input type="email" placeholder="Email Address *" className="w-full px-5 py-4 border border-gray-300 rounded-xl focus:outline-none focus:border-cyan-500 transition" required />
                <input type="tel" placeholder="Phone / WhatsApp *" className="w-full px-5 py-4 border border-gray-300 rounded-xl focus:outline-none focus:border-cyan-500 transition" required />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <input type="text" placeholder="City *" className="w-full px-5 py-4 border border-gray-300 rounded-xl focus:outline-none focus:border-cyan-500 transition" required />
                <input type="text" placeholder="State *" className="w-full px-5 py-4 border border-gray-300 rounded-xl focus:outline-none focus:border-cyan-500 transition" required />
              </div>

              <select className="w-full px-5 py-4 border border-gray-300 rounded-xl focus:outline-none focus:border-cyan-500 transition">
                <option>Interested In</option>
                <option>State Distributorship</option>
                <option>District Distributorship</option>
                <option>C&F Agency</option>
                <option>Super Stockist</option>
                <option>Franchise/PCD</option>
              </select>

              <textarea rows={4} placeholder="Message (Optional)" className="w-full px-5 py-4 border border-gray-300 rounded-xl focus:outline-none focus:border-cyan-500 transition resize-none"></textarea>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-[#003087] to-cyan-600 hover:from-cyan-600 hover:to-blue-700 text-white font-bold text-lg py-5 rounded-xl transition shadow-lg hover:shadow-2xl transform hover:-translate-y-1"
              >
                Submit Application  →
              </button>

              <p className="text-center text-sm text-gray-500 mt-6">
                Our business team will contact you within <span className="font-bold text-[#003087]">24 hours</span>
              </p>
            </form>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-20">
          <div className="inline-flex items-center gap-4 bg-cyan-50 px-10 py-6 rounded-full shadow-lg">
            <svg className="w-10 h-10 text-cyan-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
            <div className="text-left">
              <p className="text-sm text-gray-600">Call our Partnership Desk</p>
              <p className="text-2xl font-bold text-[#003087]"> <a href="tel:+917505266931">+91 75052 66931</a></p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BecomeDistributor;