import React, { useRef, useState, useEffect } from 'react';
import { Star, Quote } from 'lucide-react';

const Testimonials = () => {
  const carouselRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const testimonials = [
    {
      name: 'Sarah Mitchell',
      role: 'Business Owner',
      text: 'MX Legal Aid handled my business dispute with exceptional professionalism. Their strategic approach and clear communication made a complex situation manageable. Highly recommended!',
      rating: 5
    },
    {
      name: 'James Robertson',
      role: 'Property Developer',
      text: 'Outstanding service from start to finish. The team at MX Legal Aid guided me through a complicated property transaction with expertise and patience. Truly exceptional.',
      rating: 5
    },
    {
      name: 'Emily Chen',
      role: 'Private Client',
      text: 'When I needed legal support during a difficult family matter, MX Legal Aid provided compassionate guidance and achieved the best possible outcome. Forever grateful.',
      rating: 5
    },
    {
      name: 'David Thompson',
      role: 'Corporate Executive',
      text: 'Professional, knowledgeable, and results-driven. MX Legal Aid represented me in a complex commercial case and exceeded all expectations. Best legal team I have worked with.',
      rating: 5
    }
  ];

  useEffect(() => {
    const carousel = carouselRef.current;
    if (!carousel) return;

    const handleScroll = () => {
      requestAnimationFrame(() => {
        const scrollLeft = carousel.scrollLeft;
        const cardWidth = carousel.querySelector('.testimonial-card')?.offsetWidth || 0;
        const gap = 16;
        const index = Math.round(scrollLeft / (cardWidth + gap));
        setActiveIndex(Math.min(index, testimonials.length - 1));
      });
    };

    carousel.addEventListener('scroll', handleScroll);
    return () => carousel.removeEventListener('scroll', handleScroll);
  }, [testimonials.length]);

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
    <section className="relative py-16 overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 w-full h-full"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1497366216548-37526070297c?w=1920&h=1080&fit=crop)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        }}
      />
      <div className="absolute inset-0 w-full h-full bg-white/75" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-10">
          <h2 className="text-4xl font-heading font-bold text-charcoal mb-4">
            Client <span className="text-burgundy">Testimonials</span>
          </h2>
          <div className="w-24 h-1 bg-gold mx-auto mb-6" />
          <p className="text-lg text-graphite leading-relaxed">
            Don't just take our word for it—hear from clients who have experienced the MX Legal Aid difference.
          </p>
        </div>

        {/* Desktop Grid / Mobile Carousel */}
        <div className="relative">
          <div className="-mx-4 md:mx-0">
            <div
              ref={carouselRef}
              className="flex md:grid md:grid-cols-2 gap-4 md:gap-6 overflow-x-auto md:overflow-visible scroll-snap-x hide-scrollbar px-6 md:px-0 py-2"
            >
              {testimonials.map((testimonial, index) => (
                <div
                  key={index}
                  className="testimonial-card flex-[0_0_calc(100vw-4rem)] md:flex-none w-[calc(100vw-4rem)] md:w-auto scroll-snap-center group"
                >
                  <div className="relative bg-off-white rounded-lg border border-stone-grey p-8 h-full hover:shadow-lg transition-all duration-300 overflow-hidden">
                    {/* Decorative Corner Accent - Quarter Circle */}
                    <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-gold/15 to-transparent rounded-bl-full transform translate-x-8 -translate-y-8 group-hover:scale-110 transition-transform duration-300" />
                    
                    <div className="relative z-10">
                      {/* Quote Icon */}
                      <div className="bg-burgundy/5 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                        <Quote className="text-burgundy" size={24} />
                      </div>

                      {/* Stars */}
                      <div className="flex gap-1 mb-4">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <Star key={i} className="text-gold fill-gold" size={18} />
                        ))}
                      </div>

                      {/* Testimonial Text */}
                      <p className="text-graphite leading-relaxed mb-6 italic">
                        "{testimonial.text}"
                      </p>

                      {/* Client Info */}
                      <div className="border-t border-stone-grey pt-4">
                        <h4 className="font-heading font-bold text-charcoal">
                          {testimonial.name}
                        </h4>
                        <p className="text-sm text-graphite">{testimonial.role}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Progressive Dot Indicators - Mobile Only */}
          <div className="flex justify-center gap-2 mt-6 md:hidden">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => scrollToCard(index)}
                className={`transition-all duration-300 rounded-full ${
                  activeIndex === index
                    ? 'w-8 h-2 bg-burgundy'
                    : 'w-2 h-2 bg-stone-grey'
                }`}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Trust Badge */}
        <div className="mt-8 text-center">
          <div className="inline-flex items-center gap-2 bg-burgundy/5 border border-burgundy/10 px-6 py-3 rounded-full">
            <Star className="text-gold fill-gold" size={20} />
            <span className="font-heading font-semibold text-charcoal">
              4.9/5 Average Client Rating
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;

