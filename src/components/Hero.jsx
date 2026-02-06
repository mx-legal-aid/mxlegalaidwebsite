import React from 'react';
import { ArrowRight, Shield, Scale, Award } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative bg-charcoal-graphite text-off-white pt-36 pb-20 lg:pt-40 lg:pb-32 overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-burgundy/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-gold/5 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-burgundy/10 border border-gold/20 px-6 py-2 rounded-full mb-6">
            <Award className="text-gold" size={20} />
            <span className="text-gold font-medium">Award-Winning Legal Representation</span>
          </div>

          {/* Main Heading */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold mb-6 leading-tight">
            Expert Legal Solutions
            <br />
            <span className="text-gold">When You Need Them Most</span>
          </h1>

          {/* Subheading */}
          <p className="text-lg md:text-xl text-stone-grey mb-10 max-w-2xl mx-auto leading-relaxed">
            With over 25 years of combined experience, MX Legal Aid provides trusted, professional legal services across multiple practice areas. Your rights deserve the strongest defense.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <a
              href="#contact"
              className="bg-burgundy text-off-white px-8 py-4 rounded-md font-heading font-semibold text-lg hover:bg-burgundy-gold hover:shadow-xl transition-all duration-300 inline-flex items-center justify-center gap-2 group"
            >
              Speak to a Solicitor
              <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
            </a>
            <a
              href="#practice-areas"
              className="bg-transparent border-2 border-gold text-off-white px-8 py-4 rounded-md font-heading font-semibold text-lg hover:bg-gold hover:text-charcoal transition-all duration-300"
            >
              View Practice Areas
            </a>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 sm:gap-8 max-w-3xl mx-auto">
            <div className="flex flex-col items-center">
              <div className="bg-burgundy/10 p-4 rounded-full mb-3">
                <Shield className="text-gold" size={32} />
              </div>
              <h3 className="text-3xl font-heading font-bold text-gold mb-1">500+</h3>
              <p className="text-stone-grey">Cases Won</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="bg-burgundy/10 p-4 rounded-full mb-3">
                <Scale className="text-gold" size={32} />
              </div>
              <h3 className="text-3xl font-heading font-bold text-gold mb-1">25+</h3>
              <p className="text-stone-grey">Years Experience</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="bg-burgundy/10 p-4 rounded-full mb-3">
                <Award className="text-gold" size={32} />
              </div>
              <h3 className="text-3xl font-heading font-bold text-gold mb-1">98%</h3>
              <p className="text-stone-grey">Client Satisfaction</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

