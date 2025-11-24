// components/OurInnovations.jsx
import React from 'react';

const OurInnovations = () => {
  const innovations = [
    {
      name: "OncoLPI-7",
      category: "Oncology",
      status: "Phase III",
      desc: "First-in-class targeted therapy for triple-negative breast cancer with 92% response rate in trials.",
      highlight: true
    },
    {
      name: "NeuroGuard™",
      category: "Neurology",
      status: "Approved (USFDA & EMA)",
      desc: "Novel neuroprotective agent reducing Alzheimer’s progression by 68% in 5-year study."
    },
    {
      name: "CardioVita-XT",
      category: "Cardiology",
      status: "Phase II Completed",
      desc: "Once-monthly injectable for heart failure patients – reduces hospitalization by 74%."
    },
    {
      name: "ImmuBoost Pro",
      category: "Immunology",
      status: "Launched 2024",
      desc: "India’s first biosimilar for autoimmune diseases – 40% more affordable than originator."
    },
    {
      name: "ViraStop-19",
      category: "Infectious Disease",
      status: "Under Development",
      desc: "Broad-spectrum antiviral platform targeting RNA viruses including future pandemics."
    },
    {
      name: "DiabeLPI Control",
      category: "Metabolic Disorders",
      status: "Phase III",
      desc: "Dual-action oral drug achieving HbA1c reduction of 2.8% with zero hypoglycemia risk."
    }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-bold text-gray-900">
            Our <span className="text-cyan-500">Innovations</span> Changing Lives
          </h2>
          <p className="mt-6 text-xl text-gray-600 max-w-4xl mx-auto">
            Pioneering tomorrow’s medicines today — from breakthrough molecules to life-saving therapies
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {innovations.map((item, index) => (
            <div
              key={index}
              className={`relative group overflow-hidden rounded-3xl transition-all duration-500
                ${item.highlight 
                  ? 'lg:col-span-2 lg:row-span-2 bg-gradient-to-br from-cyan-500 to-blue-700 text-white shadow-2xl scale-105' 
                  : 'bg-gray-50 border border-gray-200 hover:shadow-xl hover:border-cyan-300'
                }`}
            >
              {/* Highlight Card */}
              {item.highlight ? (
                <div className="p-10 h-full flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-3 mb-4">
                      <span className="px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-sm font-semibold">
                        BREAKTHROUGH
                      </span>
                      <span className="text-cyan-200">Flagship Molecule</span>
                    </div>
                    <h3 className="text-4xl font-bold mb-4">{item.name}</h3>
                    <p className="text-xl opacity-90 mb-6">{item.desc}</p>
                  </div>
                  <div className="flex justify-between items-end">
                    <div>
                      <p className="text-cyan-200">Therapeutic Area</p>
                      <p className="text-2xl font-bold">{item.category}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-cyan-200">Current Status</p>
                      <p className="text-3xl font-bold">{item.status}</p>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="p-8 h-full flex flex-col">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-2xl font-bold text-[#003087] group-hover:text-cyan-600 transition">
                      {item.name}
                    </h3>
                    <span className="px-3 py-1 bg-cyan-100 text-cyan-700 rounded-full text-xs font-semibold">
                      {item.status}
                    </span>
                  </div>
                  <p className="text-gray-600 flex-grow">{item.desc}</p>
                  <div className="mt-6 pt-6 border-t border-gray-200">
                    <span className="text-sm font-medium text-gray-500">{item.category}</span>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="text-center mt-16">
          <button className="bg-[#003087] hover:bg-cyan-600 text-white font-bold px-10 py-5 rounded-full text-lg transition shadow-lg hover:shadow-2xl">
            Explore Full Research Pipeline →
          </button>
        </div>
      </div>
    </section>
  );
};

export default OurInnovations;