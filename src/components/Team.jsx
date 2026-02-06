import React, { useRef, useState, useEffect } from 'react';
import { Linkedin, Mail, Award } from 'lucide-react';

const Team = () => {
  const carouselRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const teamMembers = [
    {
      name: 'Margaret Sutherland',
      role: 'Senior Partner',
      specialization: 'Criminal & Corporate Law',
      experience: '25 years',
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop'
    },
    {
      name: 'Jonathan Pierce',
      role: 'Partner',
      specialization: 'Property & Commercial Law',
      experience: '18 years',
      image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=400&fit=crop'
    },
    {
      name: 'Dr. Amelia Brooks',
      role: 'Senior Solicitor',
      specialization: 'Family & Estate Law',
      experience: '15 years',
      image: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=400&h=400&fit=crop'
    },
    {
      name: 'Marcus Chen',
      role: 'Senior Solicitor',
      specialization: 'Personal Injury & Litigation',
      experience: '12 years',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop'
    }
  ];

  useEffect(() => {
    const carousel = carouselRef.current;
    if (!carousel) return;

    const handleScroll = () => {
      requestAnimationFrame(() => {
        const scrollLeft = carousel.scrollLeft;
        const cardWidth = carousel.querySelector('.team-card')?.offsetWidth || 0;
        const gap = 16;
        const index = Math.round(scrollLeft / (cardWidth + gap));
        setActiveIndex(Math.min(index, teamMembers.length - 1));
      });
    };

    carousel.addEventListener('scroll', handleScroll);
    return () => carousel.removeEventListener('scroll', handleScroll);
  }, [teamMembers.length]);

  const scrollToCard = (index) => {
    const carousel = carouselRef.current;
    if (!carousel) return;

    const card = carousel.children[index];
    if (!card) return;

    const cardLeft = card.offsetLeft;
    const cardWidth = card.offsetWidth;
    const containerWidth = carousel.clientWidth;
    const scrollPosition = cardLeft - (containerWidth - cardWidth) / 2;

    carousel.scrollTo({ left: scrollPosition, behavior: 'smooth' });
  };

  return (
    <section id="team" className="py-20 bg-off-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-4xl font-heading font-bold text-charcoal mb-4">
            Meet Our <span className="text-gold">Expert Team</span>
          </h2>
          <div className="w-24 h-1 bg-burgundy mx-auto mb-6" />
          <p className="text-lg text-graphite leading-relaxed">
            Our accomplished solicitors bring decades of combined experience and unwavering dedication to every case.
          </p>
        </div>

        {/* Desktop Grid / Mobile Carousel */}
        <div className="relative">
          <div className="-mx-4 md:mx-0">
            <div
              ref={carouselRef}
              className="flex md:grid md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 overflow-x-auto md:overflow-visible scroll-snap-x hide-scrollbar px-6 md:px-0 py-2"
            >
              {teamMembers.map((member, index) => (
                <div
                  key={index}
                  className="team-card flex-[0_0_calc(100vw-4rem)] md:flex-none w-[calc(100vw-4rem)] md:w-auto scroll-snap-center group"
                >
                  <div 
                    className="relative bg-white rounded-xl overflow-hidden hover:-translate-y-2 transition-all duration-300 h-full border-2 border-transparent hover:border-gold/50"
                    style={{
                      boxShadow: '0 4px 20px rgba(122, 30, 46, 0.1), 0 0 0 1px rgba(199, 168, 110, 0.1)',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.boxShadow = '0 10px 40px rgba(122, 30, 46, 0.2), 0 0 30px rgba(199, 168, 110, 0.3), 0 0 0 2px rgba(199, 168, 110, 0.4)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.boxShadow = '0 4px 20px rgba(122, 30, 46, 0.1), 0 0 0 1px rgba(199, 168, 110, 0.1)';
                    }}
                  >
                    {/* Gradient Top Border */}
                    <div className="h-1.5 bg-burgundy-gold" />
                    
                    {/* Image */}
                    <div 
                      className="relative h-72 overflow-hidden"
                      style={{
                        boxShadow: 'inset 0 0 20px rgba(199, 168, 110, 0.2)'
                      }}
                    >
                      <img
                        src={member.image}
                        alt={member.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        style={{
                          filter: 'drop-shadow(0 0 8px rgba(199, 168, 110, 0.3))'
                        }}
                      />
                      {/* Gradient Overlay on Hover */}
                      <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      
                      {/* Award Badge */}
                      <div 
                        className="absolute top-4 right-4 bg-gold text-charcoal p-2.5 rounded-lg"
                        style={{
                          boxShadow: '0 4px 15px rgba(199, 168, 110, 0.5), 0 0 20px rgba(199, 168, 110, 0.3)'
                        }}
                      >
                        <Award size={22} />
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-6">
                      <h3 className="text-2xl font-heading font-bold text-charcoal mb-2">
                        {member.name}
                      </h3>
                      <p className="text-burgundy font-bold text-lg mb-4">{member.role}</p>
                      
                      <div className="space-y-2 mb-5">
                        <div className="flex items-start gap-2">
                          <span className="text-gold mt-1">•</span>
                          <p className="text-sm text-graphite">
                            <span className="font-semibold text-charcoal">Specialization:</span> {member.specialization}
                          </p>
                        </div>
                        <div className="flex items-start gap-2">
                          <span className="text-gold mt-1">•</span>
                          <p className="text-sm text-graphite">
                            <span className="font-semibold text-charcoal">Experience:</span> {member.experience}
                          </p>
                        </div>
                      </div>

                      {/* Social Links */}
                      <div className="flex gap-3 pt-4 border-t border-stone-grey">
                        <a
                          href="#"
                          className="flex-1 bg-burgundy/5 p-3 rounded-lg hover:bg-burgundy hover:text-off-white transition-all duration-300 flex items-center justify-center group/link"
                          aria-label="LinkedIn"
                        >
                          <Linkedin className="text-burgundy group-hover/link:text-off-white transition-colors" size={20} />
                        </a>
                        <a
                          href="#"
                          className="flex-1 bg-burgundy/5 p-3 rounded-lg hover:bg-burgundy hover:text-off-white transition-all duration-300 flex items-center justify-center group/link"
                          aria-label="Email"
                        >
                          <Mail className="text-burgundy group-hover/link:text-off-white transition-colors" size={20} />
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Progressive Dot Indicators - Mobile Only */}
          <div className="flex justify-center gap-2 mt-6 md:hidden">
            {teamMembers.map((_, index) => (
              <button
                key={index}
                onClick={() => scrollToCard(index)}
                className={`transition-all duration-300 rounded-full ${
                  activeIndex === index
                    ? 'w-8 h-2 bg-burgundy'
                    : 'w-2 h-2 bg-stone-grey'
                }`}
                aria-label={`Go to team member ${index + 1}`}
              />
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <p className="text-lg text-graphite mb-6">
            Want to work with our experienced team?
          </p>
          <a
            href="#contact"
            className="inline-block bg-burgundy text-off-white px-8 py-4 rounded-md font-heading font-semibold hover:bg-burgundy-gold hover:shadow-xl transition-all duration-300"
          >
            Schedule a Consultation
          </a>
        </div>
      </div>
    </section>
  );
};

export default Team;

