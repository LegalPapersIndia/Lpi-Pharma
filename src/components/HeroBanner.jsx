// components/HeroWithAbout.jsx
import React, { useState, useEffect } from 'react';

const HeroWithAbout = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    "https://static.investindia.gov.in/s3fs-public/2022-07/pexels-pixabay-139398.jpg",
    "https://indoreinstitute.com/wp-content/uploads/2021/09/pharmaceutical-industry.jpg",
    "https://ijpras.com/assets/main/bg1.jpg",
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <>
      {/* Ultra Premium Hero Carousel */}
      <section className="relative h-screen overflow-hidden">
        {/* Background Images */}
        {slides.map((img, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-all duration-1500 ease-in-out ${
              currentSlide === index ? 'opacity-100 scale-100' : 'opacity-0 scale-105'
            }`}
          >
            <img
              src={img}
              alt={`LPI Pharma Excellence ${index + 1}`}
              className="w-full h-full object-cover"
            />
            {/* Premium Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-black/70"></div>
          </div>
        ))}

        {/* Logo - Premium Style */}
        <div className="absolute top-8 left-8 z-20">
          <div className="flex items-center gap-3">
            <div className="bg-white/95 backdrop-blur-sm px-6 py-3 rounded-2xl shadow-2xl">
              <h1 className="text-4xl md:text-5xl font-black tracking-tight">
                <span className="text-[#003087]">LPI</span>
                <span className="text-cyan-500"> Pharma</span>
              </h1>
            </div>
            <div className="hidden md:block h-16 w-1 bg-cyan-400 rounded-full animate-pulse"></div>
          </div>
        </div>

        {/* Slide Indicators - Modern */}
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex gap-4 z-20">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentSlide(i)}
              className={`transition-all duration-500 ${
                currentSlide === i
                  ? 'w-24 h-1 bg-cyan-400 rounded-full shadow-lg shadow-cyan-400/50'
                  : 'w-12 h-1 bg-white/40 backdrop-blur-sm rounded-full hover:bg-white/70'
              }`}
            />
          ))}
        </div>

        {/* Subtle Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <svg className="w-8 h-8 text-white/70" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </section>

      {/* Premium About Section */}
      <section className="relative bg-white -mt-20 pt-32 pb-24 overflow-hidden">
        {/* Background Decoration */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-20 left-10 w-96 h-96 bg-cyan-400 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-600 rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            
            {/* Left: Content */}
            <div className="space-y-8">
              <div>
                <p className="text-cyan-500 font-semibold text-lg tracking-wider uppercase mb-4">Since 1995 • 30 Years of Excellence</p>
                <h2 className="text-5xl md:text-6xl font-black text-gray-900 leading-tight">
                  Pioneering Healthcare
                  <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#003087] to-cyan-600">
                    That Saves Lives
                  </span>
                </h2>
              </div>

              <p className="text-xl text-gray-600 leading-relaxed">
                LPI Pharma is a globally trusted, research-driven pharmaceutical powerhouse dedicated to 
                developing innovative, affordable, and life-changing medicines for millions across the world.
              </p>

              <p className="text-lg text-gray-600 leading-relaxed">
                From our cutting-edge R&D facility in Gujarat, India, we have launched <strong>200+ patented formulations</strong> 
                and proudly serve patients in <strong>40+ countries</strong> with unwavering commitment to quality, 
                innovation, and accessibility.
              </p>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-8 mt-12">
                {[
                  { num: "30+", label: "Years of Trust" },
                  { num: "200+", label: "Innovative Molecules" },
                  { num: "40+", label: "Countries Served" }
                ].map((stat, i) => (
                  <div key={i} className="text-center group">
                    <h3 className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-[#003087] to-cyan-600 group-hover:scale-110 transition">
                      {stat.num}
                    </h3>
                    <p className="text-gray-600 font-medium mt-2">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Timeline - Glassmorphism Card */}
            <div className="relative">
              <div className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl p-10 border border-white/50">
                <h3 className="text-4xl font-bold text-[#003087] mb-10 flex items-center gap-4">
                  <span className="w-2 h-16 bg-gradient-to-b from-cyan-500 to-blue-600 rounded-full"></span>
                  Our Journey of Excellence
                </h3>

                <div className="space-y-8">
                  {[
                    { year: "1995", title: "Foundation Year", desc: "Started with a vision for affordable innovation" },
                    { year: "2008", title: "First Breakthrough", desc: "Launched revolutionary oncology drug" },
                    { year: "2015", title: "Global Certification", desc: "Achieved WHO-GMP & EU-GMP standards" },
                    { year: "2022", title: "International Expansion", desc: "Entered 10 new global markets" },
                    { year: "2025", title: "30 Years Strong", desc: "Celebrating trust, innovation & care" },
                  ].map((milestone, i) => (
                    <div key={i} className="flex gap-6 group">
                      <div className="flex-shrink-0">
                        <div className="w-20 h-20 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-2xl flex items-center justify-center text-white text-2xl font-black shadow-lg group-hover:scale-110 transition">
                          {milestone.year.slice(-2)}
                        </div>
                      </div>
                      <div className="pt-3">
                        <h4 className="text-xl font-bold text-gray-900">{milestone.title}</h4>
                        <p className="text-gray-600">{milestone.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-10 pt-8 border-t-2 border-dashed border-cyan-200">
                  <p className="text-2xl font-bold text-center text-[#003087]">
                    Building a Healthier Tomorrow, Today
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default HeroWithAbout;