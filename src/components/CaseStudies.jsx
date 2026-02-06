import React, { useRef, useState, useEffect } from 'react';
import { TrendingUp, CheckCircle, DollarSign } from 'lucide-react';
import Modal from './Modal';

const CaseStudies = () => {
  const carouselRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [caseStudyModalOpen, setCaseStudyModalOpen] = useState(false);

  const caseStudies = [
    {
      category: 'Criminal Defense',
      title: 'Successfully Defended Major Fraud Charges',
      result: 'All charges dismissed',
      outcome: 'Client fully exonerated after comprehensive defense strategy',
      impact: 'Preserved client\'s professional reputation and freedom',
      icon: CheckCircle
    },
    {
      category: 'Personal Injury',
      title: 'Secured £2.5M Compensation',
      result: '£2.5M settlement',
      outcome: 'Maximum compensation for severe workplace injury claim',
      impact: 'Financial security and full medical support for client',
      icon: DollarSign
    },
    {
      category: 'Commercial Law',
      title: 'Resolved Complex Business Dispute',
      result: 'Favorable settlement',
      outcome: '£1.8M awarded to client in breach of contract case',
      impact: 'Protected business interests and recovered significant losses',
      icon: TrendingUp
    },
    {
      category: 'Family Law',
      title: 'Achieved Equitable Custody Agreement',
      result: 'Joint custody granted',
      outcome: 'Fair arrangement prioritizing children\'s best interests',
      impact: 'Maintained family relationships and stability',
      icon: CheckCircle
    }
  ];

  useEffect(() => {
    const carousel = carouselRef.current;
    if (!carousel) return;

    const handleScroll = () => {
      requestAnimationFrame(() => {
        const scrollLeft = carousel.scrollLeft;
        const cardWidth = carousel.querySelector('.case-card')?.offsetWidth || 0;
        const gap = 16;
        const index = Math.round(scrollLeft / (cardWidth + gap));
        setActiveIndex(Math.min(index, caseStudies.length - 1));
      });
    };

    carousel.addEventListener('scroll', handleScroll);
    return () => carousel.removeEventListener('scroll', handleScroll);
  }, [caseStudies.length]);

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
    <section id="case-studies" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-4xl font-heading font-bold text-charcoal mb-4">
            Proven <span className="text-burgundy">Results That Speak</span>
          </h2>
          <div className="w-24 h-1 bg-gold mx-auto mb-6" />
          <p className="text-lg text-graphite leading-relaxed">
            Real cases, real results. See how we've helped clients achieve favorable outcomes in complex legal matters.
          </p>
        </div>

        {/* Desktop Grid / Mobile Carousel */}
        <div className="relative">
          <div className="-mx-4 md:mx-0">
            <div
              ref={carouselRef}
              className="flex md:grid md:grid-cols-2 gap-4 md:gap-6 overflow-x-auto md:overflow-visible scroll-snap-x hide-scrollbar px-6 md:px-0 py-2"
            >
              {caseStudies.map((caseStudy, index) => {
                const Icon = caseStudy.icon;
                return (
                  <div
                    key={index}
                    className="case-card flex-[0_0_calc(100vw-4rem)] md:flex-none w-[calc(100vw-4rem)] md:w-auto scroll-snap-center group"
                  >
                    <div 
                      className="relative bg-off-white rounded-lg border-2 p-8 h-full hover:shadow-xl transition-all duration-300 overflow-hidden"
                      style={{ borderColor: '#7A1E2E' }}
                      onMouseEnter={(e) => e.currentTarget.style.borderColor = '#C7A86E'}
                      onMouseLeave={(e) => e.currentTarget.style.borderColor = '#7A1E2E'}
                    >
                      {/* Decorative Corner Accent - Quarter Circle */}
                      <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-burgundy/10 to-transparent rounded-bl-full transform translate-x-8 -translate-y-8 group-hover:scale-110 transition-transform duration-300" />
                      
                      <div className="relative z-10">
                        {/* Category Badge */}
                        <div className="inline-block bg-burgundy text-off-white px-4 py-1.5 rounded-full text-sm font-semibold mb-4">
                          {caseStudy.category}
                        </div>

                        {/* Icon */}
                        <div className="bg-gold/10 w-14 h-14 rounded-lg flex items-center justify-center mb-4">
                          <Icon className="text-gold" size={28} />
                        </div>

                        {/* Title */}
                        <h3 className="text-xl font-heading font-bold text-charcoal mb-3">
                          {caseStudy.title}
                        </h3>

                        {/* Result Highlight */}
                        <div className="bg-white border border-gold/30 rounded-lg p-4 mb-4">
                          <p className="text-sm text-graphite mb-1">Result:</p>
                          <p className="text-lg font-heading font-bold text-burgundy">
                            {caseStudy.result}
                          </p>
                        </div>

                        {/* Details */}
                        <div className="space-y-3 mb-6">
                          <div>
                            <p className="text-sm font-semibold text-charcoal mb-1">Outcome:</p>
                            <p className="text-sm text-graphite">{caseStudy.outcome}</p>
                          </div>
                          <div>
                            <p className="text-sm font-semibold text-charcoal mb-1">Impact:</p>
                            <p className="text-sm text-graphite">{caseStudy.impact}</p>
                          </div>
                        </div>

                        {/* Read Case Link */}
                        <button
                          type="button"
                          onClick={() => setCaseStudyModalOpen(true)}
                          className="inline-flex items-center gap-2 text-burgundy font-semibold hover:text-gold transition-colors group/link"
                        >
                          Read Full Case Study
                          <span className="group-hover/link:translate-x-1 transition-transform">→</span>
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Progressive Dot Indicators - Mobile Only */}
          <div className="flex justify-center gap-2 mt-6 md:hidden">
            {caseStudies.map((_, index) => (
              <button
                key={index}
                onClick={() => scrollToCard(index)}
                className={`transition-all duration-300 rounded-full ${
                  activeIndex === index
                    ? 'w-8 h-2 bg-burgundy'
                    : 'w-2 h-2 bg-stone-grey'
                }`}
                aria-label={`Go to case study ${index + 1}`}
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
            Discuss Your Case
          </a>
        </div>

        <Modal
          isOpen={caseStudyModalOpen}
          onClose={() => setCaseStudyModalOpen(false)}
          title="This is a showcase site"
        >
          <p className="mb-3">
            On a live site, &quot;Read Full Case Study&quot; would link to a dedicated <strong>case study page</strong> with full details, outcomes, and client testimonials—great for SEO and building trust.
          </p>
          <p className="text-sm text-graphite">
            This is a demo/showcase site only; no individual case study pages are implemented.
          </p>
        </Modal>

        {/* Disclaimer */}
        <div className="mt-8 text-center">
          <p className="text-sm text-graphite italic max-w-3xl mx-auto">
            * Case results depend on a variety of factors unique to each case. Past results do not guarantee future outcomes.
          </p>
        </div>
      </div>
    </section>
  );
};

export default CaseStudies;

