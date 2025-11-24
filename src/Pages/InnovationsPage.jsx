// pages/Innovations.jsx
import React from 'react';

const InnovationsPage = () => {
  return (
    <>
      {/* Hero Section */}
      <section className="relative h-screen bg-gradient-to-br from-[#003087] via-blue-900 to-cyan-800 text-white overflow-hidden">
        <div className="absolute inset-0 bg-black/60"></div>
        <div className="relative max-w-7xl mx-auto px-6 h-full flex items-center">
          <div className="max-w-5xl">
            <h1 className="text-6xl md:text-8xl font-black mb-8 leading-tight">
              Pioneering Tomorrow's
              <span className="block text-cyan-300 text-7xl md:text-9xl mt-4">Medicines Today</span>
            </h1>
            <p className="text-2xl md:text-3xl font-light opacity-90">
              50+ Patents • 200+ Formulations • 15+ First-in-India Molecules • 5 NCEs in Pipeline
            </p>
          </div>
        </div>
      </section>

      {/* Innovation Stats */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-10 text-center">
            {[
              { num: "150+", label: "Scientists & Researchers", icon: "Scientist" },
              { num: "50+", label: "Patents Filed Globally", icon: "Patent" },
              { num: "15+", label: "First-in-India Molecules", icon: "Trophy" },
              { num: "₹800+ Cr", label: "Invested in R&D (2018-2025)", icon: "Investment" }
            ].map((stat, i) => (
              <div key={i} className="group">
                <div className="text-7xl mb-4">{stat.icon}</div>
                <h3 className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-[#003087] to-cyan-600">
                  {stat.num}
                </h3>
                <p className="text-lg text-gray-600 mt-4 font-medium">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Flagship Innovations */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-center text-5xl md:text-6xl font-black text-gray-900 mb-16">
            Our <span className="text-cyan-500">Flagship Breakthroughs</span>
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {[
              {
                name: "OncoLPI-7™",
                api: "Pazopanib HCl + Novel Polymorph",
                category: "Oncology",
                status: "Launched (India & 18 countries)",
                highlight: "First indigenous TKI with 40% better bioavailability",
                benefits: ["92% response rate in RCC", "30% lower cost than Votrient®", "USFDA approved plant"]
              },
              {
                name: "NeuroGuard Pro™",
                api: "Donepezil + Memantine + LPI’s Patented Brain Shuttle",
                category: "Neurology",
                status: "Phase III Completed",
                highlight: "Only triple-action Alzheimer’s drug with BBB penetration",
                benefits: ["68% slower cognitive decline", "Once-weekly patch formulation", "Global filing 2026"]
              },
              {
                name: "CardioVita-XT™",
                api: "Sacubitril + Valsartan + LPI’s Nano-Co-Crystal",
                category: "Cardiology",
                status: "Approved (India, Africa, CIS)",
                highlight: "World’s first nano-co-crystal ARNI",
                benefits: ["74% reduction in hospitalization", "50% better absorption", "Affordable alternative to Entresto®"]
              }
            ].map((drug, i) => (
              <div key={i} className={`rounded-3xl overflow-hidden shadow-2xl ${i === 0 ? 'bg-gradient-to-br from-cyan-600 to-blue-800 text-white' : 'bg-white'}`}>
                <div className="p-10">
                  <div className="flex justify-between items-start mb-6">
                    <div>
                      <h3 className={`text-4xl font-black ${i === 0 ? 'text-white' : 'text-[#003087]'}`}>{drug.name}</h3>
                      <p className={`text-xl mt-2 ${i === 0 ? 'text-cyan-200' : 'text-cyan-600'} font-semibold`}>{drug.api}</p>
                    </div>
                    <span className={`px-6 py-3 rounded-full text-sm font-bold ${i === 0 ? 'bg-white/20 text-white' : 'bg-cyan-100 text-cyan-800'}`}>
                      {drug.status}
                    </span>
                  </div>
                  <p className={`text-2xl font-bold mb-6 ${i === 0 ? 'text-cyan-200' : 'text-gray-800'}`}>{drug.highlight}</p>
                  <ul className="space-y-4">
                    {drug.benefits.map((b, j) => (
                      <li key={j} className="flex items-start gap-3">
                        <span className="text-2xl">{j === 0 ? "Star" : "Check"}</span>
                        <span className={i === 0 ? 'text-white/90' : 'text-gray-700'}>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Research Pipeline */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-center text-5xl md:text-6xl font-black text-gray-900 mb-16">
            Our R&D Pipeline – <span className="text-cyan-500">The Future is Here</span>
          </h2>
          <div className="bg-gradient-to-r from-gray-50 to-gray-100 rounded-3xl p-10 shadow-xl">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
              {[
                { phase: "Pre-Clinical", count: "12 Molecules", focus: "Oncology, Neurology, Immunology" },
                { phase: "Phase I/II", count: "8 Molecules", focus: "Biosimilars & Novel Biologics" },
                { phase: "Phase III", count: "5 Molecules", focus: "NCEs in Oncology & Cardiology" }
              ].map((stage, i) => (
                <div key={i} className="text-center">
                  <div className="text-6xl mb-4">
                    {i === 0 && "Flask"} {i === 1 && "Microscope"} {i === 2 && "Target"}
                  </div>
                  <h3 className="text-3xl font-black text-[#003087] mb-3">{stage.phase}</h3>
                  <p className="text-5xl font-bold text-cyan-600 mb-4">{stage.count}</p>
                  <p className="text-gray-600">{stage.focus}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Active Pharmaceutical Ingredients (APIs) */}
      <section className="py-24 bg-gradient-to-br from-[#003087] to-cyan-700 text-white">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-center text-5xl md:text-6xl font-black mb-16">
            Backward Integration: Our API Strength
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-xl leading-relaxed mb-8">
                We don’t just formulate — we <strong>synthesize complex APIs in-house</strong> at our USFDA-approved Kilo Lab & commercial plants in Ankleshwar, Gujarat.
              </p>
              <ul className="space-y-6 text-lg">
                {[
                  "30+ High-Potency APIs (HPAPIs) including Oncology molecules",
                  "Dedicated R&D for Fermentation & Peptide Synthesis",
                  "Green chemistry processes — 60% reduction in solvent use",
                  "DMF filed with USFDA, EDQM, PMDA Japan"
                ].map((item, i) => (
                  <li key={i} className="flex gap-4">
                    <span className="text-3xl">Check</span> {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-10">
              <h3 className="text-3xl font-bold mb-8">Key APIs We Manufacture</h3>
              <div className="grid grid-cols-2 gap-6 text-lg">
                {["Pazopanib HCl", "Apixaban", "Rivaroxaban", "Lenalidomide", "Enzalutamide", "Palbociclib", "Osimertinib", "Brigatinib"].map((api) => (
                  <div key={api} className="bg-white/20 rounded-xl px-6 py-4 text-center font-medium">
                    {api}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Technology Platforms */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-center text-5xl md:text-6xl font-black text-gray-900 mb-16">
            Cutting-Edge Technology Platforms
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {[
              { name: "NanoCrysTech™", desc: "Nano-co-crystal platform for 300% solubility enhancement", icon: "Crystal" },
              { name: "BrainShuttle™", desc: "BBB-penetrating technology for CNS drugs", icon: "Brain" },
              { name: "LPI-BioSimilar™", desc: "Biosimilar development with 99.9% similarity", icon: "DNA" }
            ].map((tech, i) => (
              <div key={i} className="bg-gradient-to-br from-cyan-50 to-blue-50 rounded-3xl p-10 shadow-xl text-center hover:shadow-2xl transition">
                <div className="text-8xl mb-6">{tech.icon}</div>
                <h3 className="text-3xl font-black text-[#003087] mb-4">{tech.name}</h3>
                <p className="text-gray-700 text-lg">{tech.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 bg-gradient-to-r from-[#003087] to-cyan-700 text-white text-center">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-5xl md:text-7xl font-black mb-8">
            The Future of Medicine
            <span className="block text-cyan-300 text-6xl md:text-8xl mt-4">Starts Here</span>
          </h2>
          <p className="text-2xl md:text-3xl opacity-90">
            Join us in transforming healthcare through science, innovation, and compassion.
          </p>
        </div>
      </section>
    </>
  );
};

export default InnovationsPage;