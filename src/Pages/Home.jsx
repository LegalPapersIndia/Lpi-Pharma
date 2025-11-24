import React from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import HeroBanner from '../components/HeroBanner'
import Process from '../components/Process'
import Team from '../components/Team'
import OurInnovations from '../components/OurInnovation'
import WhyUs from '../components/Whyus'
import BecomeDistributor from '../components/BecomeDistributor'

const Home = () => {
  return (
    <>
    <Navbar />
    <HeroBanner />
    <Process />
    <OurInnovations />
    <Team />
    <WhyUs  />
    <BecomeDistributor />
    <Footer />
    </>
  )
}

export default Home