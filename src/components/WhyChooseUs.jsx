import React from 'react';
import { Clock, Users, Target, Award } from 'lucide-react';

const WhyChooseUs = () => {
  const reasons = [
    {
      icon: Clock,
      title: '24/7 Availability',
      description: 'Round-the-clock support when you need legal assistance most'
    },
    {
      icon: Users,
      title: 'Expert Team',
      description: 'Highly qualified solicitors with specialized expertise'
    },
    {
      icon: Target,
      title: 'Results-Driven',
      description: 'Focused on achieving the best possible outcomes for clients'
    },
    {
      icon: Award,
      title: 'Award-Winning',
      description: 'Recognized excellence in legal service delivery'
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        {/* Hero Image */}
        <div 
          className="max-w-5xl mx-auto mb-12 rounded-xl overflow-hidden border-2"
          style={{ borderColor: '#7A1E2E' }}
        >
          <img
            src="https://images.unsplash.com/photo-1521791136064-7986c2920216?w=1200&h=400&fit=crop"
            alt="Why Choose Us"
            className="w-full h-64 md:h-80 object-cover"
          />
        </div>

        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-4xl font-heading font-bold text-charcoal mb-4">
            Why Choose <span className="text-burgundy">MX Legal Aid</span>
          </h2>
          <div className="w-24 h-1 bg-gold mx-auto mb-6" />
          <p className="text-lg text-graphite leading-relaxed">
            When your rights and future are at stake, you need more than just legal representation—you need a dedicated partner committed to your success.
          </p>
        </div>

        {/* Reasons Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {reasons.map((reason, index) => {
            const Icon = reason.icon;
            return (
              <div
                key={index}
                className="relative bg-off-white rounded-lg border-2 p-8 hover:shadow-lg transition-all duration-300 group overflow-hidden"
                style={{ borderColor: '#7A1E2E' }}
                onMouseEnter={(e) => e.currentTarget.style.borderColor = '#C7A86E'}
                onMouseLeave={(e) => e.currentTarget.style.borderColor = '#7A1E2E'}
              >
                {/* Decorative Corner Accent - Diagonal Cut */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-burgundy/10 to-transparent transform rotate-45 translate-x-8 -translate-y-8 group-hover:scale-110 transition-transform duration-300" />
                
                <div className="relative z-10">
                  <div className="bg-white border border-gold/20 w-14 h-14 rounded-lg flex items-center justify-center mb-5 group-hover:border-gold/40 transition-colors">
                    <Icon className="text-burgundy" size={28} />
                  </div>
                  <h3 className="text-xl font-heading font-bold text-charcoal mb-3">
                    {reason.title}
                  </h3>
                  <p className="text-graphite leading-relaxed">
                    {reason.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center bg-burgundy/5 rounded-xl p-12 border border-burgundy/10">
          <h3 className="text-2xl font-heading font-bold text-charcoal mb-4">
            Ready to Experience the Difference?
          </h3>
          <p className="text-graphite mb-6 max-w-2xl mx-auto">
            Join hundreds of satisfied clients who have trusted MX Legal Aid with their most important legal matters.
          </p>
          <a
            href="#contact"
            className="inline-block bg-burgundy text-off-white px-8 py-4 rounded-md font-heading font-semibold hover:bg-burgundy-gold hover:shadow-xl transition-all duration-300"
          >
            Schedule Your Consultation
          </a>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;

