// components/OurTeam.jsx
import React from 'react';

const Team = () => {
  const team = [
    { name: "Dr. Rajesh Patel", role: "Founder & CEO", desc: "30+ years in pharmaceutical research", img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400" },
    { name: "Dr. Priya Sharma", role: "Chief Scientific Officer", desc: "PhD from IIT Bombay, 50+ patents", img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400" },
    { name: "Mr. Amit Desai", role: "Head of Manufacturing", desc: "USFDA & EU-GMP expert", img: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400" },
    { name: "Dr. Neha Mehta", role: "Medical Director", desc: "Led 15+ global clinical trials", img: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400" },
    { name: "Mr. Vikram Singh", role: "Chief Financial Officer", desc: "Ex-Pfizer, 25 years in pharma finance", img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400" },
    { name: "Ms. Ananya Roy", role: "Head of Global Business", desc: "Expanded to 40+ countries", img: "https://images.unsplash.com/photo-1580489940927-4777e2e0e6c4?w=400" },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Meet the <span className="text-cyan-500">Visionaries</span> Behind LPI Pharma
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            A perfect blend of scientific brilliance, industry experience, and passion for patient care
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {team.map((member, i) => (
            <div
              key={i}
              className="group relative bg-white rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500"
            >
              <div className="aspect-w-1 aspect-h-1 overflow-hidden">
                <img
                  src={member.img}
                  alt={member.name}
                  className="w-full h-80 object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60"></div>
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-6 text-white transform translate-y-4 group-hover:translate-y-0 transition-transform">
                <h3 className="text-2xl font-bold">{member.name}</h3>
                <p className="text-cyan-300 font-semibold">{member.role}</p>
                <p className="text-sm mt-2 opacity-90">{member.desc}</p>
              </div>

              {/* LinkedIn Icon */}
              <a href="#" className="absolute top-4 right-4 w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition">
                <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19 0h-14c-2.76 0-5 2.24-5 5v14c0 2.76 2.24 5 5 5h14c2.76 0 5-2.24 5-5v-14c0-2.76-2.24-5-5-5zm-11 19h-3v-10h3v10zm-1.5-11.38c-.97 0-1.75-.79-1.75-1.75s.78-1.75 1.75-1.75 1.75.79 1.75 1.75-.78 1.75-1.75 1.75zm13.5 11.38h-3v-5.5c0-1.31-.03-3-1.83-3-1.83 0-2.11 1.43-2.11 2.9v5.6h-3v-10h2.88v1.37h.04c.4-.76 1.38-1.56 2.84-1.56 3.04 0 3.58 2 3.58 4.59v5.6z"/>
                </svg>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Team;