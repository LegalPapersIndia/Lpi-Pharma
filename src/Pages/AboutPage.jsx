// pages/AboutUs.jsx
import React from 'react';

const AboutUsPage = () => {
  return (
    <>
      {/* Hero Banner */}
      <section className="relative h-screen bg-gradient-to-br from-[#003087] via-blue-900 to-cyan-800 text-white overflow-hidden">
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="relative max-w-7xl mx-auto px-6 h-full flex items-center">
          <div className="max-w-4xl">
            <h1 className="text-6xl md:text-8xl font-black mb-6 leading-tight">
              Building a Healthier World
              <span className="block text-cyan-300 text-5xl md:text-7xl mt-4">Since 1995</span>
            </h1>
            <p className="text-2xl md:text-3xl opacity-90 font-light">
              30 Years • 200+ Molecules • 40+ Countries • Millions of Lives Touched
            </p>
          </div>
        </div>
      </section>

      {/* Company Introduction */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-5xl md:text-6xl font-black text-gray-900 mb-8">
            Who We Are
          </h2>
          <div className="text-xl md:text-2xl text-gray-700 space-y-6 max-w-5xl mx-auto leading-relaxed">
            <p>
              <strong className="text-[#003087]">LPI Pharma</strong> is not just a pharmaceutical company — 
              we are a <span className="text-cyan-600 font-bold">mission-driven organization</span> committed to 
              discovering, developing, and delivering innovative and affordable medicines that save and improve lives globally.
            </p>
            <p>
              Founded in 1995 in Ahmedabad, Gujarat, we began as a small R&D-focused unit with 15 passionate scientists. 
              Today, we stand tall as one of India’s fastest-growing, research-driven pharmaceutical companies with 
              <strong> state-of-the-art USFDA & EMA-approved facilities</strong>, a portfolio of <strong>200+ high-quality formulations</strong>, 
              and presence in <strong>over 40 countries</strong>.
            </p>
            <p className="text-2xl font-semibold text-[#003087] mt-10">
              From Cancer to Cardiology, Neurology to Critical Care — we are redefining healthcare standards with science, trust, and accessibility.
            </p>
          </div>
        </div>
      </section>

      {/* 30-Year Journey - Premium Timeline */}
      <section className="py-24 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-center text-5xl md:text-6xl font-black text-gray-900 mb-20">
            Our 30-Year Journey of Excellence
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
            {[
              { year: "1995", title: "Foundation", desc: "Started R&D lab in Ahmedabad with vision of affordable innovation", icon: "Start" },
              { year: "2008", title: "First Breakthrough", desc: "Launched OncoLPI-7 — India's first indigenous targeted oncology drug", icon: "Trophy" },
              { year: "2015", title: "Global Certification", desc: "Achieved USFDA, EMA, WHO-GMP approvals", icon: "Certificate" },
              { year: "2020", title: "COVID Warrior", desc: "Supplied life-saving drugs to 25+ nations during pandemic", icon: "Shield" },
              { year: "2025", title: "Global Leader", desc: "5000+ employees • 40+ countries • 200+ molecules • Zero recalls", icon: "Globe" },
            ].map((m, i) => (
              <div key={i} className="text-center group">
                <div className="relative">
                  <div className="w-28 h-28 mx-auto bg-gradient-to-br from-cyan-500 to-blue-700 rounded-full flex items-center justify-center text-white text-4xl font-black shadow-2xl mb-6 group-hover:scale-110 transition-all duration-500">
                    {m.icon}
                  </div>
                  {i < 4 && (
                    <div className="hidden md:block absolute top-14 left-28 w-full h-1 bg-gradient-to-r from-cyan-500 to-transparent -z-10"></div>
                  )}
                </div>
                <h3 className="text-3xl font-black text-[#003087] mb-2">{m.year}</h3>
                <h4 className="text-xl font-bold text-gray-800 mb-3">{m.title}</h4>
                <p className="text-gray-600 text-sm leading-relaxed">{m.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Strengths Grid */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-center text-5xl md:text-6xl font-black text-gray-900 mb-20">
            Why the World Trusts <span className="text-cyan-500">LPI Pharma</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
            {[
              { title: "Research-Driven", desc: "150+ scientists • 50+ patents filed • AI-powered drug discovery", icon: "Microscope" },
              { title: "Global Quality", desc: "USFDA • EMA • WHO-GMP • EU-GMP • Zero observations in last 5 audits", icon: "Check Circle" },
              { title: "Manufacturing Excellence", desc: "2 world-class plants • 100% in-house • Fully automated sterile lines", icon: "Factory" },
              { title: "Patient-First Pricing", desc: "Premium quality at 40–70% lower cost than global brands", icon: "Heart" },
            ].map((item, i) => (
              <div key={i} className="bg-gradient-to-br from-gray-50 to-white rounded-3xl p-10 shadow-xl hover:shadow-2xl hover:-translate-y-4 transition-all border border-gray-100">
                <div className="text-7xl mb-6">{item.icon}</div>
                <h3 className="text-2xl font-bold text-[#003087] mb-4">{item.title}</h3>
                <p className="text-gray-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Therapeutic Focus */}
      <section className="py-24 bg-gradient-to-br from-[#003087] to-cyan-700 text-white">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-center text-5xl md:text-6xl font-black mb-20">
            Therapeutic Areas We Lead
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {[
              "Oncology (Targeted & Immunotherapy)",
              "Cardiology & Nephrology",
              "Neurology & Psychiatry",
              "Infectious Diseases & Critical Care",
              "Diabetology & Metabolic Disorders",
              "Gastroenterology & Respiratory"
            ].map((area, i) => (
              <div key={i} className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 text-center hover:bg-white/20 transition">
                <div className="text-6xl mb-4">
                  {i === 0 && "Cancer"} {i === 1 && "Heartbeat"} {i === 2 && "Brain"} {i === 3 && "Shield"} {i === 4 && "Droplet"} {i === 5 && "Lungs"}
                </div>
                <p className="text-xl font-bold">{area}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Global Footprint */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-5xl md:text-6xl font-black text-gray-900 mb-10">
            Trusted in <span className="text-cyan-500">40+ Countries</span>
          </h2>
          <p className="text-xl text-gray-600 mb-16 max-w-4xl mx-auto">
            Our medicines are registered and distributed across Asia, Africa, CIS, Latin America, Middle East & Southeast Asia through a robust regulatory and supply chain network.
          </p>
          <div className="bg-white rounded-3xl shadow-2xl p-12">
            <div className="text-6xl font-black text-[#003087] mb-8">Exporting to the World</div>
            <div className="grid grid-cols-3 md:grid-cols-6 gap-8 text-gray-700 font-medium">
              {["India", "Nigeria", "Kenya", "Vietnam", "Philippines", "Sri Lanka", "Myanmar", "Uzbekistan", "Ghana", "Peru", "Iraq", "Yemen"].map((country) => (
                <div key={country} className="hover:text-cyan-600 transition">{country}</div>
              ))}
            </div>
            <p className="mt-8 text-lg text-gray-600">+ 28 more countries</p>
          </div>
        </div>
      </section>

      {/* Leadership & CSR */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <h2 className="text-5xl font-black text-gray-900 mb-10">Leadership with Purpose</h2>
            <p className="text-xl text-gray-700 leading-relaxed">
              Led by <strong>Dr. Rajesh Patel</strong> (Founder & CEO) — a visionary with 35+ years in pharmaceutical research — 
              our leadership team combines scientific brilliance with deep industry experience from IIT, AIIMS, and global pharma giants.
            </p>
            <p className="text-lg text-gray-600 mt-6">
              We believe in <strong>Patient-First Science</strong> — every decision, from lab to market, is guided by one question: 
              "How does this improve patient outcomes?"
            </p>
          </div>
          <div>
            <h2 className="text-5xl font-black text-gray-900 mb-10">Beyond Business — Our CSR</h2>
            <ul className="space-y-6 text-lg text-gray-700">
              {[
                "Free cancer treatment camps across rural India",
                "Medicine donation worth ₹50+ Crore in last 5 years",
                "LPI Health Foundation — supporting 10,000+ underprivileged patients annually",
                "Women empowerment programs in manufacturing units"
              ].map((item, i) => (
                <li key={i} className="flex gap-4">
                  <span className="text-cyan-500 text-2xl">Check</span> {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Final Message */}
      <section className="py-24 bg-gradient-to-r from-[#003087] to-cyan-700 text-white text-center">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-5xl md:text-7xl font-black mb-8">
            We Don’t Just Make Medicines
          </h2>
          <p className="text-3xl md:text-5xl font-bold opacity-90">
            We Create Hope
          </p>
          <p className="text-2xl mt-10 opacity-80">
            Together, let’s build a healthier tomorrow — one patient, one community, one nation at a time.
          </p>
        </div>
      </section>
    </>
  );
};

export default AboutUsPage;