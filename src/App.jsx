// App.jsx
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Import Pages
import Home from './Pages/Home';
import AboutUsPage from './Pages/AboutPage';
import OurInnovations from './Pages/InnovationsPage';
import Team from './Pages/TeamPage';
import BecomeDistributor from './Pages/BecomeDistributorPage';
import DiseaseAndCure from './Pages/DiseaseAndCurePage.jsx';
import ContactUs from './Pages/ContactUsPage.jsx';
import Navbar from './components/Navbar'; 
import Footer from './components/Footer'; 

const App = () => {
  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        {/* Navbar fixed on all pages */}
        <Navbar />

        {/* Main Content */}
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<AboutUsPage />} />
            <Route path="/innovations" element={<OurInnovations />} />
            <Route path="/team" element={<Team />} />
            <Route path="/become-distributor" element={<BecomeDistributor />} />
            <Route path="/disease-cure" element={<DiseaseAndCure />} />
            <Route path="/contact" element={<ContactUs />} />
            
            {/* Optional: 404 Page */}
            <Route path="*" element={
              <div className="h-screen flex items-center justify-center text-4xl text-gray-500">
                404 - Page Not Found
              </div>
            } />
          </Routes>
        </main>

        {/* Footer (optional) */}
        <Footer />
      </div>
    </Router>
  );
};

export default App;