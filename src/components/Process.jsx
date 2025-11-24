// components/OurProcess.jsx
import React from 'react';

const Process = () => {
  const steps = [
    {
      title: "Research & Discovery",
      desc: "AI-driven target identification with genomic analysis and high-throughput screening.",
      icon: (
        <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-1.036 0-1.875.84-1.875 1.875v15.75c0 1.036.84 1.875 1.875 1.875h12.75c1.036 0 1.875-.84 1.875-1.875V5.625c0-1.036-.84-1.875-1.875-1.875H10.5z"/>
        </svg>
      )
    },
    {
      title: "Pre-Clinical Development",
      desc: "In-vitro & in-vivo studies in GLP-certified labs ensuring safety & efficacy.",
      icon: (
        <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5.25 14.25M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 014.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15.3M14.25 3.104c.251.023.501.05.75.082M19.8 15.3l-3.75 3.75m-7.5-3H6c-.546 0-1 .454-1 1v1.5c0 .546.454 1 1 1h4.5m-4.5 0h12.75m-12.75 0a3 3 0 01-3-3v-1.5c0-1.657 1.343-3 3-3m0 0a3 3 0 013 3v1.5c0 1.657-1.343 3-3 3m-9-9a2.25 2.25 0 100-4.5 2.25 2.25 0 000 4.5zm.233 12a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z"/>
        </svg>
      )
    },
    {
      title: "Clinical Trials",
      desc: "Phase I-III global trials with 100% ethical compliance and real-time monitoring.",
      icon: (
        <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z"/>
        </svg>
      )
    },
    {
      title: "Regulatory Approval",
      desc: "Approvals from USFDA, EMA, WHO, DCGI & 30+ stringent authorities worldwide.",
      icon: (
        <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10.125 2.25h-4.5c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125v-9M10.125 2.25h.375a9 9 0 019 9v.375m-9.75 2.25h4.5m-4.5 3.75h4.5m-4.5 3.75h4.5"/>
        </svg>
      )
    },
    {
      title: "Manufacturing",
      desc: "EU-GMP & USFDA certified plants with end-to-end automation and zero defects.",
      icon: (
        <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.75 21h16.5M4.5 3h15M5.25 3v18m13.5-18v18M9 6.75h1.5m-1.5 3h1.5m-1.5 3h1.5m3-6H15m-1.5 3H15m-1.5 3H15M9 21v-3.375c0-.621.504-1.125 1.125-1.125h3.75c.621 0 1.125.504 1.125 1.125V21"/>
        </svg>
      )
    },
    {
      title: "Global Delivery",
      desc: "Temperature-controlled logistics reaching patients in 40+ countries on time.",
      icon: (
        <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.75 3.75v4.5m0-4.5h4.5m-4.5 0L9 9m5.25-5.25H18m-3.75 0v4.5m0-4.5L9 9m6 6l-6-6m6 6v4.5m0-4.5H9m6 6h4.5m-4.5 0v-3"/>
        </svg>
      )
    }
  ];

  return (
    <section className="py-24 bg-gray-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <div className="text-center mb-20">
          <h2 className="text-5xl md:text-6xl font-bold text-gray-900">
            From Lab to Life:
            <span className="block text-cyan-500 mt-2">Our End-to-End Process</span>
          </h2>
          <p className="mt-6 text-xl text-gray-600 max-w-4xl mx-auto">
            A seamless, science-first journey backed by cutting-edge technology and global standards
          </p>
        </div>

        {/* Process Cards with Animated Flow Line */}
        <div className="relative">
          {/* Flow Line */}
          <div className="absolute left-0 right-0 top-32 hidden lg:block">
            <svg className="w-full h-32" viewBox="0 0 1200 120" fill="none">
              <path
                d="M 50 60 L 250 60 L 450 60 L 650 60 L 850 60 L 1050 60"
                stroke="#06b6d4"
                strokeWidth="3"
                strokeLinecap="round"
                className="animate-draw"
              />
              <circle cx="50" cy="60" r="12" fill="#06b6d4" />
              <circle cx="250" cy="60" r="12" fill="#06b6d4" />
              <circle cx="450" cy="60" r="12" fill="#06b6d4" />
              <circle cx="650" cy="60" r="12" fill="#06b6d4" />
              <circle cx="850" cy="60" r="12" fill="#06b6d4" />
              <circle cx="1050" cy="60" r="12" fill="#06b6d4" />
            </svg>
          </div>

          {/* Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 relative z-10">
            {steps.map((step, index) => (
              <div
                key={index}
                className="group bg-white/80 backdrop-blur-xl rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100 hover:border-cyan-200 hover:-translate-y-4"
              >
                {/* Icon Circle */}
                <div className="w-20 h-20 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-2xl flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform">
                  {step.icon}
                </div>

                {/* Number */}
                <div className="text-6xl font-black text-cyan-500/10 absolute -top-4 -right-4">
                  0{index + 1}
                </div>

                {/* Content */}
                <h3 className="text-2xl font-bold text-[#003087] mb-4">{step.title}</h3>
                <p className="text-gray-600 leading-relaxed">{step.desc}</p>

                {/* Arrow for mobile */}
                {index < steps.length - 1 && (
                  <div className="lg:hidden mt-6 flex justify-end">
                    <svg className="w-8 h-8 text-cyan-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Optional: Add this to your global CSS or Tailwind config for animation */}
      <style jsx>{`
        @keyframes draw {
          from { stroke-dashoffset: 1200; }
          to { stroke-dashoffset: 0; }
        }
        .animate-draw {
          stroke-dasharray: 1200;
          stroke-dashoffset: 1200;
          animation: draw 4s ease-out forwards;
        }
      `}</style>
    </section>
  );
};

export default Process;