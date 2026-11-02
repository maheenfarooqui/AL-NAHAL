import React from 'react'
import Header from '../components/layout/Header'
import Footer from '../components/layout/Footer'
import Hero from '../components/ui/Hero'
import WhatWeDo from '../components/ui/WhatWeDo'
import WhyUs from '../components/ui/WhyUs'
import HoneyType from '../components/ui/HoneyType'
import Store from '../components/ui/Store'
import Contact from '../components/ui/Contact'
import Testimonials from '../components/ui/Testimonials'
import FAQ from "../components/ui/FAQ";

const Home = () => {
  return (
    <div>
        <Header /> 
      <Hero />
      <WhatWeDo />
      <WhyUs />
      <HoneyType />
      <Store />
      <Testimonials />
      <FAQ />
      <Contact />
      <Footer />
    </div>
  )
}

export default Home
