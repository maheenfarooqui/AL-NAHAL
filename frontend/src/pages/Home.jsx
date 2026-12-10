import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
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
  const { hash } = useLocation();

  // Coming from another page with a link like "/#contactOur":
  // scroll to that section once the page has rendered.
  useEffect(() => {
    if (!hash) return;
    const timer = setTimeout(() => {
      document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: "smooth" });
    }, 100);
    return () => clearTimeout(timer);
  }, [hash]);

  return (
    <div>
      <Header />
      <main>
      <Hero />
      <WhatWeDo />
      <WhyUs />
      <HoneyType />
      <Store />
      <Testimonials />
      <FAQ />
      <Contact />
      </main>
      <Footer />
    </div>
  )
}

export default Home
