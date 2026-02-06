import React, { useRef, useState, useEffect } from 'react';
import { Scale, Home, Briefcase, Users, Heart, FileText, Check } from 'lucide-react';

const PracticeAreaDetails = () => {
  const carouselRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const detailedAreas = [
    {
      icon: Scale,
      title: 'Criminal Defense',
      tagline: 'Protecting Your Rights & Freedom',
      services: [
        'White Collar Crime Defense',
        'Drug Offense Representation',
        'Assault & Battery Defense',
        'DUI & Traffic Violations',
        'Theft & Property Crimes'
      ]
    },
    {
      icon: Home,
      title: 'Property Law',
      tagline: 'Comprehensive Real Estate Solutions',
      services: [
        'Residential Conveyancing',
        'Commercial Property Transactions',
        'Property Disputes & Litigation',
        'Lease Agreements',
        'Title & Boundary Issues'
      ]
    },
    {
      icon: Briefcase,
      title: 'Business Law',
      tagline: 'Supporting Business Growth',
      services: [
        'Company Formation & Structure',
        'Commercial Contracts',
        'Mergers & Acquisitions',
        'Partnership Agreements',
        'Business Dispute Resolution'
      ]
    },
    {
      icon: Users,
      title: 'Family Law',
      tagline: 'Compassionate Family Legal Support',
      services: [
        'Divorce & Separation',
        'Child Custody & Support',
        'Spousal Maintenance',
        'Adoption Proceedings',
        'Prenuptial Agreements'
      ]
    },
    {
      icon: Heart,
      title: 'Personal Injury',
      tagline: 'Maximum Compensation for Your Claim',
      services: [
        'Road Traffic Accidents',
        'Workplace Injuries',
        'Medical Negligence',
        'Slip & Fall Claims',
        'Product Liability'
      ]
    },
    {
      icon: FileText,
      title: 'Estate Planning',
      tagline: 'Securing Your Legacy',
      services: [
        'Will Preparation',
        'Trust Formation',
        'Probate Administration',
        'Power of Attorney',
        'Estate Tax Planning'
      ]
    }
  ];

  useEffect(() => {
    const carousel = carouselRef.current;
    if (!carousel) return;

    const handleScroll = () => {
      requestAnimationFrame(() => {
        const scrollLeft = carousel.scrollLeft;
        const cardWidth = carousel.querySelector('.detail-card')?.offsetWidth || 0;
        const gap = 16;
        const index = Math.round(scrollLeft / (cardWidth + gap));
        setActiveIndex(Math.min(index, detailedAreas.length - 1));
      });
    };

    carousel.addEventListener('scroll', handleScroll);
    return () => carousel.removeEventListener('scroll', handleScroll);
  }, [detailedAreas.length]);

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
    <section id="practice-details" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        {/* Hero Image */}
        <div className="max-w-5xl mx-auto mb-12 rounded-xl overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=1200&h=400&fit=crop"
            alt="Legal Services"
            className="w-full h-64 md:h-80 object-cover"
          />
        </div>

        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-4xl font-heading font-bold text-charcoal mb-4">
            Detailed <span className="text-burgundy">Practice Areas</span>
          </h2>
          <div className="w-24 h-1 bg-gold mx-auto mb-6" />
          <p className="text-lg text-graphite leading-relaxed">
            Explore our specialized legal services designed to address your specific needs with precision and expertise.
          </p>
        </div>

        {/* Desktop Grid / Mobile Carousel */}
        <div className="relative">
          <div className="-mx-4 md:mx-0">
            <div
              ref={carouselRef}
              className="flex md:grid md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 overflow-x-auto md:overflow-visible scroll-snap-x hide-scrollbar px-6 md:px-0 py-2"
            >
              {detailedAreas.map((area, index) => {
                const Icon = area.icon;
                return (
                  <div
                    key={index}
                    className="detail-card flex-[0_0_calc(100vw-4rem)] md:flex-none w-[calc(100vw-4rem)] md:w-auto scroll-snap-center group"
                  >
                    <div 
                      className="relative bg-off-white rounded-lg border-2 p-8 h-full hover:shadow-lg transition-all duration-300 overflow-hidden"
                      style={{ borderColor: '#7A1E2E' }}
                      onMouseEnter={(e) => e.currentTarget.style.borderColor = '#C7A86E'}
                      onMouseLeave={(e) => e.currentTarget.style.borderColor = '#7A1E2E'}
                    >
                      {/* Decorative Corner Accent - Diagonal Cut */}
                      <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-gold/15 to-transparent transform rotate-45 translate-x-8 -translate-y-8 group-hover:scale-110 transition-transform duration-300" />
                      
                      <div className="relative z-10">
                        {/* Icon */}
                        <div className="bg-burgundy text-off-white w-16 h-16 rounded-lg flex items-center justify-center mb-6 group-hover:bg-burgundy-gold transition-colors border-2 border-burgundy">
                          <Icon size={32} />
                        </div>

                        {/* Title & Tagline */}
                        <h3 className="text-xl font-heading font-bold text-charcoal mb-2">
                          {area.title}
                        </h3>
                        <p className="text-sm text-burgundy font-semibold mb-6">
                          {area.tagline}
                        </p>

                        {/* Services List */}
                        <ul className="space-y-3 mb-6">
                          {area.services.map((service, idx) => (
                            <li key={idx} className="flex items-start gap-2 text-sm text-graphite">
                              <Check className="text-gold flex-shrink-0 mt-0.5" size={16} />
                              <span>{service}</span>
                            </li>
                          ))}
                        </ul>

                        {/* CTA Link */}
                        <a
                          href="#contact"
                          className="inline-block text-burgundy font-semibold hover:text-gold transition-colors"
                        >
                          Discuss Your Case →
                        </a>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Progressive Dot Indicators - Mobile Only */}
          <div className="flex justify-center gap-2 mt-6 md:hidden">
            {detailedAreas.map((_, index) => (
              <button
                key={index}
                onClick={() => scrollToCard(index)}
                className={`transition-all duration-300 rounded-full ${
                  activeIndex === index
                    ? 'w-8 h-2 bg-burgundy'
                    : 'w-2 h-2 bg-stone-grey'
                }`}
                aria-label={`Go to practice area ${index + 1}`}
              />
            ))}
          </div>
        </div>

        {/* CTA Button */}
        <div className="text-center mt-12">
          <a
            href="#contact"
            className="inline-block bg-burgundy text-off-white px-8 py-4 rounded-md font-heading font-semibold hover:bg-burgundy-gold hover:shadow-xl transition-all duration-300"
          >
            Book a Consultation
          </a>
        </div>
      </div>
    </section>
  );
};

export default PracticeAreaDetails;

