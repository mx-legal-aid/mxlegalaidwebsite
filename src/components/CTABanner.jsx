import React from 'react';
import { Phone, Mail, ArrowRight } from 'lucide-react';

const CTABanner = () => {
  return (
    <section className="relative py-20 text-off-white overflow-hidden">
      {/* Polished Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-burgundy via-[#8B2635] to-gold" />
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal/20 to-transparent" />
      
      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-gold/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-burgundy/20 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Main Message */}
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold mb-6">
            Ready to Protect Your Rights?
          </h2>
          <p className="text-lg md:text-xl leading-relaxed mb-8 text-off-white/90">
            Don't face legal challenges alone. Our experienced team is ready to provide the expert guidance and strong representation you deserve.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <a
              href="#contact"
              className="bg-charcoal text-off-white px-8 py-4 rounded-md font-heading font-semibold text-lg hover:bg-graphite hover:shadow-xl transition-all duration-300 inline-flex items-center justify-center gap-2 group"
            >
              Book Your Free Consultation
              <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
            </a>
            <a
              href="tel:+1234567890"
              className="bg-transparent border-2 border-off-white text-off-white px-8 py-4 rounded-md font-heading font-semibold text-lg hover:bg-off-white hover:text-burgundy transition-all duration-300 inline-flex items-center justify-center gap-2"
            >
              <Phone size={20} />
              Call Now: (123) 456-7890
            </a>
          </div>

          {/* Quick Contact Info */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 text-off-white/80">
            <div className="flex items-center gap-2">
              <Mail size={18} />
              <span>info@mxlegalaid.com</span>
            </div>
            <span className="hidden sm:block">•</span>
            <div className="flex items-center gap-2">
              <Phone size={18} />
              <span>24/7 Emergency Support Available</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTABanner;

