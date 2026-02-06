import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Certifications from './components/Certifications';
import WhyChooseUs from './components/WhyChooseUs';
import KeyServices from './components/KeyServices';
import Experience from './components/Experience';
import Testimonials from './components/Testimonials';
import Team from './components/Team';
import CaseStudies from './components/CaseStudies';
import BlogInsights from './components/BlogInsights';
import PracticeAreaDetails from './components/PracticeAreaDetails';
import CTABanner from './components/CTABanner';
import FAQ from './components/FAQ';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen max-w-full overflow-x-hidden w-full">
      <Header />
      <main className="min-w-0 w-full">
      <Hero />
      <Certifications />
      <PracticeAreaDetails />
      <WhyChooseUs />
      <KeyServices />
      <Experience />
      <Testimonials />
      <Team />
      <CaseStudies />
      <BlogInsights />
      <CTABanner />
      <ContactForm />
      <FAQ />
      <Footer />
      </main>
    </div>
  );
}

export default App;

