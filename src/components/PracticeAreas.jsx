import React, { useRef, useState, useEffect } from 'react';
import { Scale, Home, Briefcase, Users, Heart, FileText } from 'lucide-react';

const PracticeAreas = () => {
  const carouselRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const areas = [
    {
      icon: Scale,
      title: 'Criminal Defense',
      description: 'Comprehensive defense representation for all criminal charges'
    },
    {
      icon: Home,
      title: 'Property Law',
      description: 'Expert guidance on residential and commercial property matters'
    },
    {
      icon: Briefcase,
      title: 'Business Law',
      description: 'Corporate legal services for businesses of all sizes'
    },
    {
      icon: Users,
      title: 'Family Law',
      description: 'Compassionate support through family legal challenges'
    },
    {
      icon: Heart,
      title: 'Personal Injury',
      description: 'Maximum compensation for accident and injury claims'
    },
    {
      icon: FileText,
      title: 'Estate Planning',
      description: 'Secure your legacy with comprehensive estate planning'
    }
  ];

  useEffect(() => {
    const carousel = carouselRef.current;
    if (!carousel) return;

    const handleScroll = () => {
      requestAnimationFrame(() => {
        const scrollLeft = carousel.scrollLeft;
        const cardWidth = carousel.querySelector('.practice-card')?.offsetWidth || 0;
        const gap = 16;
        const index = Math.round(scrollLeft / (cardWidth + gap));
        setActiveIndex(Math.min(index, areas.length - 1));
      });
    };

    carousel.addEventListener('scroll', handleScroll);
    return () => carousel.removeEventListener('scroll', handleScroll);
  }, [areas.length]);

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
    <section id="practice-areas" className="py-20 bg-off-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-4xl font-heading font-bold text-charcoal mb-4">
            Practice Areas Overview
          </h2>
          <p className="text-lg text-graphite leading-relaxed">
            Our experienced solicitors provide expert legal counsel across diverse practice areas, ensuring comprehensive support for your legal needs.
          </p>
        </div>

        {/* Desktop Grid / Mobile Carousel */}
        <div className="relative">
          {/* Carousel Container - Mobile Only */}
          <div className="-mx-4 md:mx-0">
            <div
              ref={carouselRef}
              className="flex md:grid md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 overflow-x-auto md:overflow-visible scroll-snap-x hide-scrollbar px-6 md:px-0 py-2"
            >
              {areas.map((area, index) => {
                const Icon = area.icon;
                return (
                  <div
                    key={index}
                    className="practice-card flex-[0_0_calc(100vw-4rem)] md:flex-none w-[calc(100vw-4rem)] md:w-auto scroll-snap-center group"
                  >
                    <div className="relative bg-white rounded-lg border border-stone-grey p-8 h-full hover:shadow-xl transition-all duration-300 overflow-hidden">
                      {/* Decorative Corner Accent - Quarter Circle */}
                      <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-burgundy/10 to-transparent rounded-bl-full transform translate-x-8 -translate-y-8 group-hover:scale-110 transition-transform duration-300" />
                      
                      <div className="relative z-10">
                        <div className="bg-burgundy/5 w-16 h-16 rounded-lg flex items-center justify-center mb-6 group-hover:bg-burgundy/10 transition-colors">
                          <Icon className="text-burgundy" size={32} />
                        </div>
                        <h3 className="text-xl font-heading font-bold text-charcoal mb-3">
                          {area.title}
                        </h3>
                        <p className="text-graphite leading-relaxed mb-4">
                          {area.description}
                        </p>
                        <a
                          href="#practice-details"
                          className="text-burgundy font-semibold hover:text-gold transition-colors inline-flex items-center gap-2"
                        >
                          Learn More
                          <span className="group-hover:translate-x-1 transition-transform">→</span>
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
            {areas.map((_, index) => (
              <button
                key={index}
                onClick={() => scrollToCard(index)}
                className={`transition-all duration-300 rounded-full ${
                  activeIndex === index
                    ? 'w-8 h-2 bg-burgundy'
                    : 'w-2 h-2 bg-stone-grey'
                }`}
                aria-label={`Go to card ${index + 1}`}
              />
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <a
            href="#contact"
            className="inline-block bg-burgundy text-off-white px-8 py-4 rounded-md font-heading font-semibold hover:bg-burgundy-gold hover:shadow-xl transition-all duration-300"
          >
            Discuss Your Case
          </a>
        </div>
      </div>
    </section>
  );
};

export default PracticeAreas;

