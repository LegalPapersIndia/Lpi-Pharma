// pages/DiseasesAndSolutions.jsx
import React from 'react';

// Correct Heroicons v2 imports (works with Vite, Next.js, CRA, etc.)
import {
  BeakerIcon,
  HeartIcon,
  CpuChipIcon,
  ShieldCheckIcon,
  AcademicCapIcon,
  ArrowPathIcon,           // was ArrowTrendingUpIcon
  UserGroupIcon,
  HandRaisedIcon,          // was HandThumbUpIcon → better icon
  CheckBadgeIcon,
  MapPinIcon,
  SparklesIcon
} from '@heroicons/react/24/solid';

const DiseasesAndSolutionsPage = () => {
  return (
    <>
      {/* Hero Section */}
      <section className="relative h-screen bg-gradient-to-br from-[#003087] via-blue-900 to-cyan-800 text-white flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=2970&auto=format&fit=crop"
            alt="Doctor and patient"
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-black/70"></div>
        </div>
        <div className="relative max-w-7xl mx-auto px-6 text-center z-10">
          <h1 className="text-6xl md:text-8xl font-black mb-8 leading-tight drop-shadow-2xl">
            Fighting Diseases
            <span className="block text-cyan-300 text-7xl md:text-9xl mt-4">With Breakthrough Science</span>
          </h1>
          <p className="text-2xl md:text-4xl font-light opacity-95 max-w-5xl mx-auto drop-shadow-lg">
            From Cancer to Alzheimer’s — We deliver hope through affordable, innovative medicines.
          </p>
        </div>
      </section>

      {/* Therapeutic Focus */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-center text-5xl md:text-6xl font-black text-gray-900 mb-16">
            Our <span className="text-cyan-500">Therapeutic Focus</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { name: "Oncology",        icon: <ShieldCheckIcon className="w-24 h-24" />, color: "from-red-600 to-pink-700",   img: "https://images.unsplash.com/photo-1631815589960-3d5e7c78c8fc?q=80&w=2970" },
              { name: "Neurology",       icon: <CpuChipIcon className="w-24 h-24" />,        color: "from-purple-600 to-indigo-700", img: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=2970" },
              { name: "Cardiology",      icon: <HeartIcon className="w-24 h-24" />,        color: "from-orange-600 to-red-700",    img: "https://images.unsplash.com/photo-1582750431088-64d73c87833d?q=80&w=2970" }
            ].map((area, i) => (
              <div key={i} className="group relative rounded-3xl overflow-hidden shadow-2xl hover:shadow-3xl transition-all duration-500">
                <img src={area.img} alt={area.name} className="w-full h-80 object-cover group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent"></div>
                <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
                  <div className={`inline-flex p-4 rounded-2xl bg-gradient-to-br ${area.color} shadow-2xl mb-6`}>
                    {area.icon}
                  </div>
                  <h3 className="text-4xl font-black mb-3">{area.name}</h3>
                  <p className="text-xl font-bold opacity-95">Advanced therapies in pipeline</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Key Diseases & Solutions */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-center text-5xl md:text-6xl font-black text-gray-900 mb-20">
            Diseases We Fight. <span className="text-cyan-500">Solutions We Deliver.</span>
          </h2>

          <div className="space-y-24">
            {[
              {
                disease: "Renal Cell Carcinoma",
                img: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?q=80&w=2970&auto=format&fit=crop",
                solution: "OncoLPI-7™ (Pazopanib Novel Polymorph)",
                price: "₹18,000/month",
                vs: "vs ₹1.2 lakh (imported)",
                launched: true
              },
              {
                disease: "Alzheimer’s Disease",
                img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRGezWiRCoL0Hh5bhqrxpTR_bdiCEenPaD0TA&s",
                solution: "NeuroGuard Pro™ (BrainShuttle™ Patch)",
                status: "Phase III • Launch 2026",
                launched: false
              },
              {
                disease: "Chronic Heart Failure",
                img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTCYYqvIhNCClL_OZIxuMTNNxmlE7yhmWYIGg&s",
                solution: "CardioVita-XT™ (Nano-Co-Crystal ARNI)",
                price: "₹980/month",
                vs: "vs ₹5,500 (Entresto®)",
                launched: true
              }
            ].map((item, i) => (
              <div key={i} className="grid grid-cols-1 lg:grid-cols-2 gap-0 rounded-3xl overflow-hidden shadow-2xl">
                <div className={`relative ${i % 2 === 1 ? 'lg:order-2' : ''}`}>
                  <img src={item.img} alt={item.disease} className="w-full h-full object-cover min-h-[500px]" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                  <div className="absolute bottom-8 left-8 text-white">
                    <h3 className="text-5xl font-black mb-2">{item.disease}</h3>
                    <p className="text-2xl opacity-90">Accessible treatment for all</p>
                  </div>
                </div>

                <div className={`p-12 lg:p-16 flex flex-col justify-center ${item.launched ? 'bg-gradient-to-br from-cyan-600 to-blue-800 text-white' : 'bg-gradient-to-br from-purple-600 to-indigo-800 text-white'}`}>
                  <div className="flex items-center gap-4 mb-8">
                    <SparklesIcon className="w-12 h-12" />
                    <span className="text-4xl font-black">LPI Solution</span>
                  </div>
                  <h4 className="text-5xl font-black mb-8">{item.solution}</h4>

                  {item.launched ? (
                    <div className="space-y-8 text-lg">
                      <div className="flex items-center gap-5">
                        <ArrowPathIcon className="w-12 h-12 text-cyan-300" />
                        <div>
                          <p className="text-4xl font-black">{item.price}</p>
                          <p className="opacity-90">{item.vs}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-5">
                        <CheckBadgeIcon className="w-12 h-12 text-green-300" />
                        <p className="text-2xl">Available across India & 18+ countries</p>
                      </div>
                    </div>
                  ) : (
                    <p className="text-2xl leading-relaxed opacity-95">
                      First once-weekly patch with proven blood-brain barrier penetration
                    </p>
                  )}

                  <div className="mt-12">
                    <span className={`inline-block px-8 py-4 rounded-full text-lg font-bold ${item.launched ? 'bg-white/25' : 'bg-white/20'}`}>
                      {item.launched ? 'Available Now' : 'Launching 2026'}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Impact Stats */}
      <section className="py-28 bg-gradient-to-r from-[#003087] to-cyan-700 text-white">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-5xl md:text-6xl font-black mb-20">Real Lives. Real Impact.</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
            {[
              { icon: <UserGroupIcon className="w-20 h-20 mx-auto mb-4 text-cyan-300" />, num: "3.2M+", label: "Patients Treated" },
              { icon: <ArrowPathIcon className="w-20 h-20 mx-auto mb-4 text-green-400" />, num: "87%", label: "Cost Reduction" },
              { icon: <AcademicCapIcon className="w-20 h-20 mx-auto mb-4 text-yellow-300" />, num: "24×7", label: "Support Active" },
              { icon: <HeartIcon className="w-20 h-20 mx-auto mb-4 text-red-400" />, num: "1.8M+", label: "Free Medicines" }
            ].map((s, i) => (
              <div key={i}>
                {s.icon}
                <h3 className="text-6xl md:text-7xl font-black text-cyan-300 mt-4">{s.num}</h3>
                <p className="text-xl mt-4 opacity-90">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LPI Cares */}
      <section className="py-28 bg-white">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-5xl md:text-6xl font-black text-gray-900 mb-12">
            LPI Cares: <span className0021="text-cyan-600">No Patient Left Behind</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-5xl mx-auto">
            {["Cancer Warriors", "BPL Families", "Rare Disease Patients"].map((t, i) => (
              <div key={i} className="bg-gradient-to-br from-cyan-50 to-blue-50 rounded-3xl p-12 shadow-xl">
                <HeartIcon className="w-20 h-20 mx-auto text-cyan-600 mb-6" />
                <p className="text-3xl font-black text-[#003087]">{t}</p>
                <p className="text-4xl font-black text-cyan-600 mt-4">100% Free Medicine</p>
              </div>
            ))}
          </div>
          <a href="/contact" className="inline-block mt-16 bg-gradient-to-r from-[#003087] to-cyan-600 hover:from-cyan-600 hover:to-blue-700 text-white font-black text-2xl px-16 py-7 rounded-xl shadow-2xl hover:shadow-3xl transform hover:-translate-y-2 transition">
            Apply for Assistance →
          </a>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-32 bg-gradient-to-r from-[#003087] to-cyan-700 text-white text-center">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-6xl md:text-8xl font-black mb-10">Hope Has a New Name</h2>
          <p className="text-4xl md:text-6xl font-light opacity-95 leading-relaxed">
            At LPI Pharma,<br />
            <span className="text-cyan-300 font-black text-6xl md:text-7xl">Every Life Matters.</span>
          </p>
        </div>
      </section>
    </>
  );
};

export default DiseasesAndSolutionsPage;