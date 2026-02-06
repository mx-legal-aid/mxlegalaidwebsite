import React from 'react';
import { TrendingUp, Users, Award, Target } from 'lucide-react';

const Experience = () => {
  const achievements = [
    {
      icon: TrendingUp,
      number: '500+',
      label: 'Successful Cases',
      description: 'Favorable outcomes across all practice areas'
    },
    {
      icon: Users,
      number: '1,200+',
      label: 'Satisfied Clients',
      description: 'Building lasting relationships through excellence'
    },
    {
      icon: Award,
      number: '15+',
      label: 'Industry Awards',
      description: 'Recognition for outstanding legal service'
    },
    {
      icon: Target,
      number: '98%',
      label: 'Success Rate',
      description: 'Consistently delivering positive results'
    }
  ];

  const milestones = [
    { year: '1998', event: 'MX Legal Aid founded' },
    { year: '2005', event: 'Expanded to multiple practice areas' },
    { year: '2012', event: 'Awarded Best Regional Law Firm' },
    { year: '2018', event: 'Reached 1,000 successful cases' },
    { year: '2023', event: 'Recognized as Top Legal Practice' }
  ];

  return (
    <section className="py-20 bg-off-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-4xl font-heading font-bold text-charcoal mb-4">
            Firm Experience & <span className="text-gold">Achievements</span>
          </h2>
          <div className="w-24 h-1 bg-burgundy mx-auto mb-6" />
          <p className="text-lg text-graphite leading-relaxed">
            Over 25 years of dedicated legal service, built on a foundation of excellence, integrity, and unwavering commitment to our clients.
          </p>
        </div>

        {/* Achievements Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {achievements.map((achievement, index) => {
            const Icon = achievement.icon;
            return (
              <div
                key={index}
                className="bg-white rounded-lg border-2 p-8 text-center hover:shadow-lg transition-all duration-300 group"
                style={{ borderColor: '#7A1E2E' }}
                onMouseEnter={(e) => e.currentTarget.style.borderColor = '#C7A86E'}
                onMouseLeave={(e) => e.currentTarget.style.borderColor = '#7A1E2E'}
              >
                <div className="bg-burgundy/5 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-burgundy/10 transition-colors">
                  <Icon className="text-burgundy" size={32} />
                </div>
                <h3 className="text-4xl font-heading font-bold text-burgundy mb-2">
                  {achievement.number}
                </h3>
                <h4 className="text-lg font-heading font-semibold text-charcoal mb-2">
                  {achievement.label}
                </h4>
                <p className="text-sm text-graphite">
                  {achievement.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Timeline */}
        <div 
          className="bg-white rounded-xl border-2 p-8 lg:p-12"
          style={{ borderColor: '#7A1E2E' }}
        >
          <h3 className="text-2xl font-heading font-bold text-charcoal text-center mb-12">
            Our Journey of Excellence
          </h3>
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-24 lg:left-1/2 top-0 bottom-0 w-0.5 bg-gold/30 lg:transform lg:-translate-x-1/2" />
            
            {/* Timeline Items */}
            <div className="space-y-8">
              {milestones.map((milestone, index) => (
                <div
                  key={index}
                  className={`relative flex items-center gap-4 lg:gap-8 ${
                    index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
                  }`}
                >
                  {/* Year Badge */}
                  <div className="flex-shrink-0 w-20 lg:flex-1 lg:w-auto lg:text-right">
                    <span className={`inline-block bg-burgundy text-off-white px-5 py-2 rounded-full font-heading font-bold text-sm min-w-[70px] text-center ${
                      index % 2 === 0 ? 'lg:ml-auto' : 'lg:mr-auto'
                    }`}>
                      {milestone.year}
                    </span>
                  </div>

                  {/* Center Dot - Desktop Only */}
                  <div className="hidden lg:block absolute lg:left-1/2 w-3 h-3 bg-gold rounded-full border-4 border-off-white lg:transform lg:-translate-x-1/2" />

                  {/* Event */}
                  <div className="flex-1 ml-8 lg:ml-0">
                    <div className={`bg-off-white rounded-lg border border-stone-grey p-4 ${
                      index % 2 === 0 ? 'lg:text-left' : 'lg:text-right'
                    }`}>
                      <p className="text-charcoal font-semibold">{milestone.event}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <p className="text-lg text-graphite mb-6">
            Ready to become part of our success story?
          </p>
          <a
            href="#contact"
            className="inline-block bg-burgundy text-off-white px-8 py-4 rounded-md font-heading font-semibold hover:bg-burgundy-gold hover:shadow-xl transition-all duration-300"
          >
            Start Your Case Today
          </a>
        </div>
      </div>
    </section>
  );
};

export default Experience;

