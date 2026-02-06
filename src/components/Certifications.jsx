import React from 'react';
import { Award, Shield, CheckCircle, Star } from 'lucide-react';

const Certifications = () => {
  const certifications = [
    {
      icon: Award,
      name: 'Law Society Accredited',
      description: 'Recognized Excellence'
    },
    {
      icon: Shield,
      name: 'Legal Aid Certified',
      description: 'Trusted Provider'
    },
    {
      icon: CheckCircle,
      name: 'ISO 9001 Certified',
      description: 'Quality Assured'
    },
    {
      icon: Star,
      name: 'Best Law Firm 2023',
      description: 'Industry Recognition'
    }
  ];

  return (
    <section className="bg-off-white py-12 border-b border-stone-grey">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center justify-center gap-8 lg:gap-12">
          <h2 className="text-lg font-heading font-bold text-charcoal uppercase tracking-wide">
            Accredited & Certified
          </h2>
          
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 w-full lg:w-auto">
            {certifications.map((cert, index) => {
              const Icon = cert.icon;
              return (
                <div
                  key={index}
                  className="flex flex-col items-center text-center group cursor-pointer"
                >
                  <div className="bg-burgundy/5 p-4 rounded-full mb-2 group-hover:bg-burgundy/10 transition-colors">
                    <Icon className="text-burgundy" size={28} />
                  </div>
                  <h3 className="text-sm font-heading font-semibold text-charcoal mb-1">
                    {cert.name}
                  </h3>
                  <p className="text-xs text-graphite">{cert.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Certifications;

