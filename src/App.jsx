import React from 'react';
import Header from './components/Header/Header';
import Hero from './components/Hero/Hero';
import About from './components/About/About';
import Clients from './components/Clients/Clients';
import OurWork from './components/OurWork/OurWork';
import Services from './components/Services/Services';
import Testimonials from './components/Testimonials/Testimonials';
import Skills from './components/Skills/Skills';
import FunFacts from './components/FunFacts/FunFacts';
import Contact from './components/Contact/Contact';
import Blog from './components/Blog/Blog';
import Marquee from './components/Marquee/Marquee';
import Footer from './components/Footer/Footer';

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Clients />
        <OurWork />
        <Services />
        <Testimonials />
        <Skills />
        <FunFacts />
        <Contact />
        <Blog />
      </main>
      <Marquee />
      <Footer />
    </>
  );
}

export default App;