// pages/TeamPage.jsx   ← or wherever you're using it
import React from 'react';

const TeamPage = () => {
  const leadership = [
    {
      name: "Dr. Rajesh Patel",
      role: "Founder & Managing Director",
      qualification: "PhD Pharmaceutical Chemistry, IIT Delhi | Ex-Director, National Institute of Pharmaceutical R&D",
      experience: "35+ years | Pioneered 7 novel drug molecules | Padma Shri Awardee 2023",
      vision: "To make world-class cancer and critical care medicines accessible to every corner of the globe.",
      img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=800&h=1000&fit=crop",
      linkedin: "#",
      email: "rajesh.patel@lpipharma.com"
    },
    {
      name: "Dr. Priya Sharma",
      role: "Chief Scientific Officer",
      qualification: "PhD Molecular Biology, IIT Bombay | PostDoc Harvard Medical School",
      experience: "50+ international patents | 120+ research publications",
      vision: "Harnessing AI and biotechnology to discover tomorrow’s medicines today.",
      img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=800&h=1000&fit=crop",
      linkedin: "#",
      email: "priya.sharma@lpipharma.com"
    },
    {
      name: "Mr. Amit Desai",
      role: "President – Global Manufacturing & Quality",
      qualification: "M.Tech Chemical Engineering, ICT Mumbai | Black Belt in Operational Excellence",
      experience: "Zero USFDA 483 observations in 8 consecutive audits",
      vision: "Quality is not an act — it is a habit. We live it every single day.",
      img: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=800&h=1000&fit=crop",
      linkedin: "#",
      email: "amit.desai@lpipharma.com"
    },
    {
      name: "Dr. Nihal Mehta",
      role: "Chief Medical Officer",
      qualification: "MD Medicine AIIMS Delhi | Fellowship in Oncology, Memorial Sloan Kettering",
      experience: "Led 22 global Phase II/III trials | 15 drugs from bench to bedside",
      vision: "Every clinical trial must answer: How do we give patients more time with their loved ones?",
      img: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=800&h=1000&fit=crop",
      linkedin: "#",
      email: "nihal.mehta@lpipharma.com"
    },
    {
      name: "Mr. Vikram Singh",
      role: "Chief Financial Officer",
      qualification: "CA, CFA | MBA IIM Ahmedabad | Ex-Pfizer & Dr. Reddy’s",
      experience: "Raised $450M+ in growth capital | 400% stock growth in 8 years",
      vision: "Financial strength must serve a higher purpose — making premium medicines affordable.",
      img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=1000&fit=crop",
      linkedin: "#",
      email: "vikram.singh@lpipharma.com"
    },
    {
      name: "Ms. Ananya Roy",
      role: "President – International Business",
      qualification: "MBA INSEAD France | Ex-Unilever & Novartis",
      experience: "Expanded from 8 to 42 countries in 6 years",
      vision: "Healthcare has no borders. Neither should access to life-saving medicines.",
      img: "https://images.unsplash.com/photo-1580489940927-4777e2e0e6c4?w=800&h=1000&fit=crop",
      linkedin: "#",
      email: "ananya.roy@lpipharma.com"
    }
  ];

  return (
    <>
      {/* Hero */}
      <section className="relative h-screen bg-gradient-to-br from-[#003087] via-blue-900 to-cyan-800 text-white flex items-center overflow-hidden">
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="relative max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-6xl md:text-8xl font-black mb-8 leading-tight">
            Leadership That
            <span className="block text-cyan-300 text-5xl md:text-7xl mt-4">Cares Deeply</span>
          </h1>
          <p className="text-2xl md:text-4xl font-light opacity-90 max-w-5xl mx-auto">
            Scientists and visionaries united by one purpose: <span className="font-bold text-cyan-300">saving lives</span>
          </p>
        </div>
      </section>

      {/* Intro */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-5xl md:text-6xl font-black text-gray-900 mb-10">
            Meet the Minds Behind <span className="text-cyan-500">LPI Pharma</span>
          </h2>
          <p className="text-xl md:text-2xl text-gray-700 max-w-5xl mx-auto leading-relaxed">
            Pioneers who turned a small R&D lab in Ahmedabad into a global force in affordable, high-quality medicine.
          </p>
        </div>
      </section>

      {/* Leadership Grid */}
      <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {leadership.map((person, i) => (
              <div key={i} className="group relative bg-white rounded-3xl overflow-hidden shadow-2xl hover:shadow-3xl transition-all duration-700 border border-gray-100">
                {/* Image */}
                <div className="relative h-96 overflow-hidden">
                  <img src={person.img} alt={person.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent"></div>
                  <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
                    <h3 className="text-3xl font-black">{person.name}</h3>
                    <p className="text-xl font-bold text-cyan-300">{person.role}</p>
                  </div>
                </div>

                {/* Details */}
                <div className="p-8 space-y-7">
                  <div>
                    <div className="flex items-center gap-3 text-[#003087] font-bold mb-2">
                      <svg className="w-6 h-6 text-cyan-500" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2L13.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L10.91 8.26L12 2Z"/></svg>
                      Credentials
                    </div>
                    <p className="text-gray-700 leading-relaxed">{person.qualification}</p>
                  </div>

                  <div>
                    <div className="flex items-center gap-3 text-[#003087] font-bold mb-2">
                      <svg className="w-6 h-6 text-cyan-500" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C8.13 2 5 5.13 5 9C5 14.25 12 22 12 22C12 22 19 14.25 19 9C19 5.13 15.87 2 12 2ZM12 11.5C10.62 11.5 9.5 10.38 9.5 9C9.5 7.62 10.62 6.5 12 6.5C13.38 6.5 14.5 7.62 14.5 9C14.5 10.38 13.38 11.5 12 11.5Z"/></svg>
                      Impact
                    </div>
                    <p className="text-gray-700 leading-relaxed">{person.experience}</p>
                  </div>

                  <div className="pt-4 border-t border-gray-200">
                    <div className="flex items-center gap-3 text-[#003087] font-bold mb-3">
                      <svg className="w-6 h-6 text-cyan-500" fill="currentColor" viewBox="0 0 24 24"><path d="M19 3H5C3.9 3 3 3.9 3 5V19C3 20.1 3.9 21 5 21H19C20.1 21 21 20.1 21 19V5C21 3.9 20.1 3 19 3ZM10 17L5 12L6.41 10.59L10 14.17L17.59 6.58L19 8L10 17Z"/></svg>
                      Vision
                    </div>
                    <p className="text-gray-800 italic leading-relaxed">"{person.vision}"</p>
                  </div>

                  {/* Social Links - Pure SVG */}
                  <div className="flex gap-4 pt-4">
                    <a href={person.linkedin} className="w-12 h-12 bg-[#003087] rounded-full flex items-center justify-center text-white hover:bg-cyan-600 transition">
                      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-10h3v10zm-1.5-11.381c-.966 0-1.75-.784-1.75-1.75s.784-1.75 1.75-1.75 1.75.784 1.75 1.75-.784 1.75-1.75 1.75zm13.5 11.381h-3v-5.5c0-1.306-.027-2.985-1.818-2.985-1.821 0-2.1 1.42-2.1 2.885v5.6h-3v-10h2.779v1.368h.041c.387-.735 1.332-1.511 2.741-1.511 2.932 0 3.475 1.93 3.475 4.439v5.704z"/>
                      </svg>
                    </a>
                    <a href={`mailto:${person.email}`} className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center text-[#003087] hover:bg-cyan-600 hover:text-white transition">
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Closing */}
      <section className="py-28 bg-gradient-to-r from-[#003087] to-cyan-700 text-white text-center">
        <div className="max-w-6xl mx-auto px-6">
          <svg className="w-24 h-24 mx-auto mb-8 text-cyan-300" fill="currentColor" viewBox="0 0 24 24">
            <path d="M17 14h-5l-1-2H7l-1 2H3l3-6h2l2 4h3l3-6h2l-3 6zM12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z"/>
          </svg>
          <h2 className="text-5xl md:text-7xl font-black mb-8">We Are More Than a Team</h2>
          <p className="text-3xl md:text-5xl font-bold opacity-90">We Are a Movement</p>
          <p className="text-2xl mt-10 max-w-4xl mx-auto opacity-80 leading-relaxed">
            This is not just our job.<br />
            <span className="text-cyan-300 font-bold text-3xl">This is our calling.</span>
          </p>
        </div>
      </section>
    </>
  );
};

export default TeamPage;