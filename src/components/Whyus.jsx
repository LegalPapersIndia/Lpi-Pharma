// components/WhyChooseUs.jsx
import React from 'react';

const WhyUs = () => {
  const reasons = [
    { num: "30+", text: "Years of Pharmaceutical Excellence" },
    { num: "200+", text: "Patented Formulations Launched" },
    { num: "40+", text: "Countries Where Patients Trust Us" },
    { num: "15+", text: "USFDA & EMA Approvals" },
    { num: "100%", text: "In-House R&D and Manufacturing" },
    { num: "Zero", text: "Product Recalls in Last Decade" }
  ];

  return (
    <section className="py-24 bg-gradient-to-br from-[#003087] to-cyan-700 text-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-bold mb-6">
            Why Global Healthcare Leaders <span className="text-cyan-300">Choose LPI Pharma</span>
          </h2>
          <p className="text-xl opacity-90 max-w-4xl mx-auto">
            We don’t just make medicines — we deliver trust, quality, and life-changing innovation
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 mb-20">
          {reasons.map((item, i) => (
            <div key={i} className="text-center group">
              <h3 className="text-6xl md:text-7xl font-black mb-2 bg-gradient-to-r from-cyan-300 to-white bg-clip-text text-transparent">
                {item.num}
              </h3>
              <p className="text-sm md:text-base opacity-90 leading-tight group-hover:opacity-100 transition">
                {item.text}
              </p>
            </div>
          ))}
        </div>

        {/* Key Differentiators */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 text-center">
          {[
            { title: "Patient-First Science", desc: "Every decision driven by patient outcomes, not just profits" },
            { title: "Global Compliance", desc: "Certified by USFDA, EMA, WHO-GMP, EU-GMP & 30+ authorities" },
            { title: "Affordable Innovation", desc: "Premium quality medicines at prices accessible to all" }
          ].map((point, i) => (
            <div key={i} className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 hover:bg-white/20 transition">
              <h4 className="text-2xl font-bold mb-4">{point.title}</h4>
              <p className="opacity-90">{point.desc}</p>
            </div>
          ))}
        </div>

        <div className="text-center mt-16">
          <p className="text-3xl font-bold italic">
            “Trusted by Doctors • Chosen by Hospitals • Loved by Patients”
          </p>
        </div>
      </div>
    </section>
  );
};

export default WhyUs;