// App.jsx (Updated)
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Import Pages
import Home from './Pages/Home';
import AboutUsPage from './Pages/AboutPage';
import OurInnovations from './Pages/InnovationsPage';
import Team from './Pages/TeamPage';
import BecomeDistributor from './Pages/BecomePartner';
import ContactUs from './Pages/ContactUsPage';
import Navbar from './components/Navbar'; 
import Footer from './components/Footer'; 
import ScrollToTop from './components/ScrollToTop';  
import DiseasesAndSolutionsPage from './Pages/DiseaseAndCurePage';

const App = () => {
  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <Navbar />

        {/* Yeh line add kar de → har route change pe top pe jayega */}
        <ScrollToTop />

        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<AboutUsPage />} />
            <Route path="/innovations" element={<OurInnovations />} />
            <Route path="/team" element={<Team />} />
            <Route path="/become-distributor" element={<BecomeDistributor />} />
            <Route path="/disease-cure" element={<DiseasesAndSolutionsPage />} />
            <Route path="/contact" element={<ContactUs />} />
            
            <Route path="*" element={
              <div className="h-screen flex items-center justify-center text-4xl text-gray-500">
                404 - Page Not Found
              </div>
            } />
          </Routes>
        </main>

        <Footer />
      </div>
    </Router>
  );
};

export default App;