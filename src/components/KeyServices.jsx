import React, { useRef, useState, useEffect } from 'react';
import { FileText, MessageSquare, Phone, Calendar, Gavel, Shield, ArrowRight } from 'lucide-react';
import Modal from './Modal';

const KeyServices = () => {
  const carouselRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [demoModalOpen, setDemoModalOpen] = useState(false);

  const services = [
    {
      icon: MessageSquare,
      title: 'Legal Consultation',
      description: 'Initial assessment of your case with expert legal advice',
      features: ['Free initial consultation', 'Confidential discussion', 'Case evaluation'],
    },
    {
      icon: FileText,
      title: 'Document Preparation',
      description: 'Professional drafting of legal documents and contracts',
      features: ['Contracts & agreements', 'Legal filings', 'Document review']
    },
    {
      icon: Gavel,
      title: 'Court Representation',
      description: 'Skilled advocacy in court proceedings and hearings',
      features: ['Trial representation', 'Motion hearings', 'Appeals']
    },
    {
      icon: Shield,
      title: 'Legal Defense',
      description: 'Comprehensive defense strategies for all charges',
      features: ['Criminal defense', 'Civil litigation', 'Dispute resolution']
    },
    {
      icon: Calendar,
      title: 'Case Management',
      description: 'End-to-end handling of your legal matters',
      features: ['Progress tracking', 'Regular updates', 'Timeline management'],
    },
    {
      icon: Phone,
      title: 'Emergency Support',
      description: '24/7 availability for urgent legal situations',
      features: ['Immediate response', 'Crisis management', 'On-call support']
    }
  ];

  useEffect(() => {
    const carousel = carouselRef.current;
    if (!carousel) return;

    const handleScroll = () => {
      requestAnimationFrame(() => {
        const scrollLeft = carousel.scrollLeft;
        const cardWidth = carousel.querySelector('.service-card')?.offsetWidth || 0;
        const gap = 16;
        const index = Math.round(scrollLeft / (cardWidth + gap));
        setActiveIndex(Math.min(index, services.length - 1));
      });
    };

    carousel.addEventListener('scroll', handleScroll);
    return () => carousel.removeEventListener('scroll', handleScroll);
  }, [services.length]);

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
    <section className="relative py-20 text-off-white overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1505664194779-8beaceb93744?w=1920&h=1080&fit=crop)',
        }}
      />
      <div className="absolute inset-0 bg-charcoal/90" />
      
      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-4xl font-heading font-bold mb-4">
            Key <span className="text-gold">Legal Services</span>
          </h2>
          <div className="w-24 h-1 bg-burgundy mx-auto mb-6" />
          <p className="text-lg text-stone-grey leading-relaxed">
            Comprehensive legal support tailored to your specific needs, delivered by experienced professionals.
          </p>
        </div>

        {/* Desktop Grid / Mobile Carousel */}
        <div className="relative">
          <div className="-mx-4 md:mx-0">
            <div
              ref={carouselRef}
              className="flex md:grid md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 overflow-x-auto md:overflow-visible scroll-snap-x hide-scrollbar px-6 md:px-0 py-2"
            >
              {services.map((service, index) => {
                const Icon = service.icon;
                return (
                  <div
                    key={index}
                    className="service-card flex-[0_0_calc(100vw-4rem)] md:flex-none w-[calc(100vw-4rem)] md:w-auto scroll-snap-center group"
                  >
                    <div className="relative bg-graphite rounded-lg border border-gold/20 p-8 h-full hover:shadow-2xl hover:border-gold/40 transition-all duration-300 overflow-hidden">
                      {/* Decorative Corner Accent - Rounded Square */}
                      <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-gold/20 to-transparent rounded-lg transform translate-x-4 -translate-y-4 group-hover:scale-110 transition-transform duration-300" />
                      
                      <div className="relative z-10">
                        <div className="bg-burgundy/20 w-16 h-16 rounded-lg flex items-center justify-center mb-6 group-hover:bg-burgundy/30 transition-colors">
                          <Icon className="text-gold" size={32} />
                        </div>
                        <h3 className="text-xl font-heading font-bold mb-3">
                          {service.title}
                        </h3>
                        <p className="text-stone-grey leading-relaxed mb-6">
                          {service.description}
                        </p>
                        <ul className="space-y-2 mb-6">
                          {service.features.map((feature, idx) => (
                            <li key={idx} className="flex items-center gap-2 text-sm text-stone-grey">
                              <span className="w-1.5 h-1.5 bg-gold rounded-full" />
                              {feature}
                            </li>
                          ))}
                        </ul>
                        <button
                          type="button"
                          onClick={() => setDemoModalOpen(true)}
                          className="inline-flex items-center gap-2 text-gold font-semibold text-sm hover:text-off-white transition-colors group/link"
                        >
                          Learn more
                          <ArrowRight className="group-hover/link:translate-x-1 transition-transform" size={18} />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Demo notice modal */}
          <Modal
            isOpen={demoModalOpen}
            onClose={() => setDemoModalOpen(false)}
            title="This is a showcase site"
          >
            <p className="mb-3">
              On a live site, this would link to a dedicated <strong>service page</strong> for each offering—improving SEO and giving users detailed information.
            </p>
            <p className="text-sm text-graphite">
              This is a demo/showcase site only; no real navigation to service pages is implemented.
            </p>
          </Modal>

          {/* Progressive Dot Indicators - Mobile Only */}
          <div className="flex justify-center gap-2 mt-6 md:hidden">
            {services.map((_, index) => (
              <button
                key={index}
                onClick={() => scrollToCard(index)}
                className={`transition-all duration-300 rounded-full ${
                  activeIndex === index
                    ? 'w-8 h-2 bg-gold'
                    : 'w-2 h-2 bg-stone-grey'
                }`}
                aria-label={`Go to service ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default KeyServices;

