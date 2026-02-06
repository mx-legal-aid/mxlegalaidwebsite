import React, { useRef, useState, useEffect } from 'react';
import { Calendar, Clock, ArrowRight } from 'lucide-react';
import Modal from './Modal';

const BlogInsights = () => {
  const carouselRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [articlesModalOpen, setArticlesModalOpen] = useState(false);
  const [readArticleModalOpen, setReadArticleModalOpen] = useState(false);

  const articles = [
    {
      category: 'Criminal Law',
      title: 'Understanding Your Rights During Police Questioning',
      excerpt: 'Essential information every citizen should know when facing police interrogation.',
      date: 'November 28, 2024',
      readTime: '5 min read',
      image: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=800&h=500&fit=crop'
    },
    {
      category: 'Property Law',
      title: 'Key Considerations When Purchasing Commercial Property',
      excerpt: 'Navigate commercial real estate transactions with confidence using expert guidance.',
      date: 'November 25, 2024',
      readTime: '7 min read',
      image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&h=500&fit=crop'
    },
    {
      category: 'Family Law',
      title: 'Child Custody Arrangements: A Comprehensive Guide',
      excerpt: 'Understanding custody options and what courts consider in their decisions.',
      date: 'November 22, 2024',
      readTime: '8 min read',
      image: 'https://images.unsplash.com/photo-1511895426328-dc8714191300?w=800&h=500&fit=crop'
    },
    {
      category: 'Business Law',
      title: 'Protecting Your Business with Proper Legal Documentation',
      excerpt: 'Essential contracts and agreements every business should have in place.',
      date: 'November 20, 2024',
      readTime: '6 min read',
      image: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=800&h=500&fit=crop'
    }
  ];

  useEffect(() => {
    const carousel = carouselRef.current;
    if (!carousel) return;

    const handleScroll = () => {
      requestAnimationFrame(() => {
        const scrollLeft = carousel.scrollLeft;
        const cardWidth = carousel.querySelector('.blog-card')?.offsetWidth || 0;
        const gap = 16;
        const index = Math.round(scrollLeft / (cardWidth + gap));
        setActiveIndex(Math.min(index, articles.length - 1));
      });
    };

    carousel.addEventListener('scroll', handleScroll);
    return () => carousel.removeEventListener('scroll', handleScroll);
  }, [articles.length]);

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
    <section id="insights" className="py-20 bg-off-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-4xl font-heading font-bold text-charcoal mb-4">
            Legal <span className="text-gold">Insights & Resources</span>
          </h2>
          <div className="w-24 h-1 bg-burgundy mx-auto mb-6" />
          <p className="text-lg text-graphite leading-relaxed">
            Stay informed with expert legal insights, guides, and updates from our experienced team.
          </p>
        </div>

        {/* Desktop Grid / Mobile Carousel */}
        <div className="relative">
          <div className="-mx-4 md:mx-0">
            <div
              ref={carouselRef}
              className="flex md:grid md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 overflow-x-auto md:overflow-visible scroll-snap-x hide-scrollbar px-6 md:px-0 py-2"
            >
              {articles.map((article, index) => (
                <div
                  key={index}
                  className="blog-card flex-[0_0_calc(100vw-4rem)] md:flex-none w-[calc(100vw-4rem)] md:w-auto scroll-snap-center group"
                >
                  <div className="relative bg-white rounded-lg border border-stone-grey overflow-hidden hover:shadow-xl transition-all duration-300">
                    {/* Image */}
                    <div className="relative h-48 overflow-hidden">
                      <img
                        src={article.image}
                        alt={article.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute top-4 left-4 bg-burgundy text-off-white px-3 py-1.5 rounded-md text-sm font-semibold">
                        {article.category}
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-6">
                      {/* Meta Info */}
                      <div className="flex items-center gap-4 text-sm text-graphite mb-3">
                        <div className="flex items-center gap-1">
                          <Calendar size={16} />
                          <span>{article.date}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock size={16} />
                          <span>{article.readTime}</span>
                        </div>
                      </div>

                      {/* Title */}
                      <h3 className="text-lg font-heading font-bold text-charcoal mb-3 line-clamp-2">
                        {article.title}
                      </h3>

                      {/* Excerpt */}
                      <p className="text-graphite text-sm leading-relaxed mb-4 line-clamp-3">
                        {article.excerpt}
                      </p>

                      {/* Read More Link */}
                      <button
                        type="button"
                        onClick={() => setReadArticleModalOpen(true)}
                        className="inline-flex items-center gap-2 text-burgundy font-semibold hover:text-gold transition-colors group/link"
                      >
                        Read Article
                        <ArrowRight className="group-hover/link:translate-x-1 transition-transform" size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Progressive Dot Indicators - Mobile Only */}
          <div className="flex justify-center gap-2 mt-6 md:hidden">
            {articles.map((_, index) => (
              <button
                key={index}
                onClick={() => scrollToCard(index)}
                className={`transition-all duration-300 rounded-full ${
                  activeIndex === index
                    ? 'w-8 h-2 bg-burgundy'
                    : 'w-2 h-2 bg-stone-grey'
                }`}
                aria-label={`Go to article ${index + 1}`}
              />
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <button
            type="button"
            onClick={() => setArticlesModalOpen(true)}
            className="inline-block bg-transparent border-2 border-burgundy text-burgundy px-8 py-4 rounded-md font-heading font-semibold hover:bg-burgundy hover:text-off-white transition-all duration-300"
          >
            View All Articles
          </button>
        </div>

        <Modal
          isOpen={articlesModalOpen}
          onClose={() => setArticlesModalOpen(false)}
          title="This is a showcase site"
        >
          <p className="mb-3">
            On a live site, this would open the full <strong>articles &amp; blog</strong> listing—with real posts, filters, and SEO-friendly URLs.
          </p>
          <p className="text-sm text-graphite">
            This is a demo/showcase site only; no blog index or article pages are implemented.
          </p>
        </Modal>

        <Modal
          isOpen={readArticleModalOpen}
          onClose={() => setReadArticleModalOpen(false)}
          title="This is a showcase site"
        >
          <p className="mb-3">
            On a live site, &quot;Read Article&quot; would open the full <strong>article page</strong> with the complete post, related articles, and SEO-friendly URLs.
          </p>
          <p className="text-sm text-graphite">
            This is a demo/showcase site only; no individual article pages are implemented.
          </p>
        </Modal>
      </div>
    </section>
  );
};

export default BlogInsights;

