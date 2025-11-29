// pages/BecomeDistributor.jsx  (or components/BecomeDistributor.jsx)
import React from 'react';

const BecomePartner = () => {
  return (
    <>
      {/* Hero Section – Full-bleed, Emotional, On-Brand */}
      <section className="relative h-screen bg-gradient-to-br from-[#003087] via-blue-900 to-cyan-800 text-white flex items-center overflow-hidden">
        <div className="absolute inset-0 bg-black/60"></div>
        <div className="relative max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-6xl md:text-8xl font-black mb-8 leading-tight">
            Grow Together.
            <span className="block text-cyan-300 text-5xl md:text-7xl mt-4">Save Lives Together.</span>
          </h1>
          <p className="text-2xl md:text-4xl font-light opacity-90 max-w-5xl mx-auto">
            Become an <span className="font-bold text-cyan-300">Authorized LPI Pharma Distributor</span><br />
            and join India’s most trusted research-driven pharmaceutical force
          </p>
          <div className="mt-12 flex flex-col sm:flex-row gap-6 justify-center">
            <a href="#apply-now" className="inline-block px-14 py-6 bg-cyan-500 text-[#003087] text-xl font-black rounded-full hover:bg-cyan-400 transform hover:scale-105 transition shadow-2xl">
              Apply as Distributor Now
            </a>
            <a href="tel:+917505266931" className="inline-block px-14 py-6 bg-white/20 backdrop-blur-md border-2 border-white/50 text-white text-xl font-bold rounded-full hover:bg-white/30 transition">
              Call +91 75052 66931
            </a>
          </div>
        </div>
      </section>

      {/* Why Partner – Premium Grid */}
      <section className="py-28 bg-white">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-5xl md:text-6xl font-black text-gray-900 mb-16">
            Why Top Distributors <span className="text-cyan-500">Choose LPI Pharma</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {[
              { title: "200+ High-Demand Molecules", desc: "Oncology • Cardiology • Neurology • Critical Care • Diabetology • Infectious Diseases" },
              { title: "Best-in-Industry Margins", desc: "Up to 45% margins + performance bonuses + yearly foreign trips" },
              { title: "Complete Marketing Support", desc: "Visual aids • LBLs • Doctor gifts • CME sponsorships • Digital campaigns" },
              { title: "99.9% On-Time Delivery", desc: "Temperature-controlled logistics • Pan-India network • Zero stock-outs" },
              { title: "Exclusive Territory Rights", desc: "District & State-level monopoly for committed partners" },
              { title: "Zero Recall History", desc: "30 years • USFDA • EMA • WHO-GMP • EU-GMP approved facilities" },
            ].map((item, i) => (
              <div key={i} className="bg-gradient-to-br from-gray-50 to-white rounded-3xl p-10 shadow-xl hover:shadow-2xl hover:-translate-y-4 transition-all border border-gray-100">
                <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-cyan-500 to-blue-700 rounded-2xl flex items-center justify-center text-white text-4xl font-black shadow-lg">
                  {i + 1}
                </div>
                <h3 className="text-2xl font-bold text-[#003087] mb-4">{item.title}</h3>
                <p className="text-gray-700 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Form Section – Now Full-Width Heroic */}
      <section id="apply-now" className="py-28 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-black text-gray-900 mb-6">
              Start Your Partnership Journey Today
            </h2>
            <p className="text-2xl text-gray-600">
              Fill the form below — our team will contact you <span className="font-bold text-[#003087]">within 24 hours</span>
            </p>
          </div>

          <div className="bg-white rounded-3xl shadow-2xl p-10 md:p-16 border border-gray-100">
            <form className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <input type="text" placeholder="Full Name *" required className="w-full px-6 py-5 text-lg border border-gray-300 rounded-xl focus:outline-none focus:border-cyan-500 transition" />
                <input type="text" placeholder="Company / Firm Name *" required className="w-full px-6 py-5 text-lg border border-gray-300 rounded-xl focus:outline-none focus:border-cyan-500 transition" />
                <input type="email" placeholder="Email Address *" required className="w-full px-6 py-5 text-lg border border-gray-300 rounded-xl focus:outline-none focus:border-cyan-500 transition" />
                <input type="tel" placeholder="Phone / WhatsApp *" required className="w-full px-6 py-5 text-lg border border-gray-300 rounded-xl focus:outline-none focus:border-cyan-500 transition" />
                <input type="text" placeholder="City *" required className="w-full px-6 py-5 text-lg border border-gray-300 rounded-xl focus:outline-none focus:border-cyan-500 transition" />
                <input type="text" placeholder="State *" required className="w-full px-6 py-5 text-lg border border-gray-300 rounded-xl focus:outline-none focus:border-cyan-500 transition" />
              </div>

              <select required className="w-full px-6 py-5 text-lg border border-gray-300 rounded-xl focus:outline-none focus:border-cyan-500 transition">
                <option value="">Interested In *</option>
                <option>State Distributorship</option>
                <option>District Distributorship</option>
                <option>C&F Agency</option>
                <option>Super Stockist</option>
                <option>PCD / Franchise</option>
                <option>Institutional / Tender Business</option>
              </select>

              <textarea rows={5} placeholder="Message (Optional) – Tell us about your current business, turnover, team size, etc." className="w-full px-6 py-5 text-lg border border-gray-300 rounded-xl focus:outline-none focus:border-cyan-500 transition resize-none"></textarea>

              <div className="text-center">
                <button
                  type="submit"
                  className="inline-block px-16 py-6 bg-gradient-to-r from-[#003087] to-cyan-600 hover:from-cyan-600 hover:to-blue-700 text-white text-xl font-black rounded-full transition shadow-2xl hover:shadow-3xl transform hover:-translate-y-2"
                >
                  Submit Application →
                </button>
              </div>

              <p className="text-center text-gray-600 mt-8">
                We respect your privacy • Your information will never be shared
              </p>
            </form>
          </div>
        </div>
      </section>

      {/* Trust Badges + Final CTA */}
      <section className="py-20 bg-gradient-to-r from-[#003087] to-cyan-700 text-white">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <div className="flex flex-wrap justify-center gap-8 mb-12">
            {["USFDA Approved", "EMA Approved", "WHO-GMP", "EU-GMP", "ISO 9001:2015", "30 Years of Trust", "Zero Product Recalls"].map((badge) => (
              <div key={badge} className="bg-white/20 backdrop-blur-sm px-8 py-4 rounded-full text-lg font-bold border border-white/30">
                {badge}
              </div>
            ))}
          </div>

          <h3 className="text-4xl md:text-5xl font-black mb-8">
            This Is Not Just Business
          </h3>
          <p className="text-2xl md:text-3xl opacity-90 max-w-4xl mx-auto leading-relaxed">
            Every partnership brings life-saving medicines to patients who need them most.<br />
            <span className="text-cyan-300 font-bold">Together, we create hope.</span>
          </p>

          <div className="mt-12 flex justify-center gap-8">
            <div className="text-center">
              <p className="text-lg opacity-80">Call our Partnership Desk</p>
              <a href="tel:+917505266931" className="text-4xl font-black text-cyan-300 hover:text-cyan-100 transition">
                +91 75052 66931
              </a>
            </div>
            <div className="text-center">
              <p className="text-lg opacity-80">Email us directly</p>
              <a href="mailto:partnership@lpipharma.com" className="text-2xl font-bold hover:text-cyan-100 transition">
                partnership@lpipharma.com
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default BecomePartner;