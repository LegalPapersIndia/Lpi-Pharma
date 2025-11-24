import React, { useState, useEffect } from 'react';

const HeroBanner = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    "https://images.unsplash.com/photo-1576092768241-dec231879fc3?w=1920&q=80",
    "https://images.unsplash.com/photo-1580281726738-0898c09d58f6?w=1920&q=80",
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
      {/* Full Screen Silent Hero Carousel – No Text */}
      <section className="relative h-screen">
        {slides.map((img, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              currentSlide === index ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <img
              src={img}
              alt={`LPI Pharma ${index + 1}`}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black bg-opacity-40"></div>
          </div>
        ))}

        {/* Only Logo in Top-Left */}
        <div className="absolute top-8 left-8 z-10">
          <h1 className="text-4xl md:text-5xl font-bold text-white">
            <span className="text-[#003087] bg-white px-3 py-1 rounded">LPI</span>
            <span className="text-cyan-400 ml-2">Pharma</span>
          </h1>
        </div>

        {/* Indicators */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex gap-3 z-10">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentSlide(i)}
              className={`transition-all duration-300 ${
                currentSlide === i
                  ? 'w-12 h-3 bg-cyan-400 rounded-full'
                  : 'w-3 h-3 bg-white bg-opacity-70 rounded-full'
              }`}
            />
          ))}
        </div>
      </section>

      {/* About Section Just Below Hero */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            
            {/* Left – Text */}
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                Pioneering Healthcare <span className="text-cyan-500">Since 1995</span>
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed mb-6">
                LPI Pharma is a research-driven pharmaceutical company committed to developing 
                innovative, affordable, and high-quality medicines that improve and extend lives 
                across the globe.
              </p>
              <p className="text-gray-600 leading-relaxed mb-8">
                From our state-of-the-art R&D center in Gujarat, India, we have successfully launched 
                over 200+ formulations and serve patients in 40+ countries with a strong focus on 
                oncology, cardiology, neurology, and infectious diseases.
              </p>
              
              <div className="grid grid-cols-3 gap-8 mt-10">
                <div>
                  <h3 className="text-4xl font-bold text-[#003087]">30+</h3>
                  <p className="text-gray-600">Years of Excellence</p>
                </div>
                <div>
                  <h3 className="text-4xl font-bold text-[#003087]">200+</h3>
                  <p className="text-gray-600">Patented Formulations</p>
                </div>
                <div>
                  <h3 className="text-4xl font-bold text-[#003087]">40+</h3>
                  <p className="text-gray-600">Countries Served</p>
                </div>
              </div>
            </div>

            {/* Right – Timeline Card */}
            <div className="bg-gradient-to-br from-cyan-50 to-blue-50 rounded-2xl p-10 shadow-xl">
              <h3 className="text-3xl font-bold text-[#003087] mb-8">Our Journey</h3>
              <div className="space-y-8">
                {[
                  { year: "1995", text: "Founded in Gujarat with a vision for affordable innovation" },
                  { year: "2008", text: "Launched first breakthrough oncology molecule" },
                  { year: "2015", text: "WHO-GMP & EU-GMP certified manufacturing facility" },
                  { year: "2022", text: "Entered 10 new international markets" },
                  { year: "2025", text: "Celebrating 30 years of trust & care" },
                ].map((item, i) => (
                  <div key={i} className="flex gap-5">
                    <div className="flex-shrink-0 w-16 h-16 bg-cyan-500 text-white rounded-full flex items-center justify-center font-bold text-xl">
                      {item.year.slice(-2)}
                    </div>
                    <div className="pt-3">
                      <h4 className="font-semibold text-gray-900">{item.year}</h4>
                      <p className="text-gray-600">{item.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default HeroBanner;