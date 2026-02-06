import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      question: 'How much does a legal consultation cost?',
      answer: 'We offer a free initial consultation for all new clients. This allows us to understand your case and provide preliminary advice without any financial commitment. Following the consultation, we will provide a clear fee structure based on your specific needs.'
    },
    {
      question: 'What should I bring to my first consultation?',
      answer: 'Please bring any relevant documents related to your case, including contracts, correspondence, court papers, identification, and a list of questions you want to discuss. Don\'t worry if you don\'t have everything—we can guide you on what additional materials may be needed.'
    },
    {
      question: 'How long will my case take to resolve?',
      answer: 'The timeline varies significantly depending on the type and complexity of your case. Simple matters may resolve in weeks, while complex litigation can take months or years. During your consultation, we\'ll provide a realistic timeline estimate based on similar cases we\'ve handled.'
    },
    {
      question: 'Do you offer payment plans?',
      answer: 'Yes, we understand that legal fees can be a concern. We offer flexible payment plans for many types of cases. Additionally, some cases may be handled on a contingency basis (no win, no fee). We\'ll discuss all financial options during your consultation.'
    },
    {
      question: 'Will I work directly with a solicitor?',
      answer: 'Absolutely. You will be assigned a dedicated solicitor who will be your primary point of contact throughout your case. While our support staff may assist with administrative tasks, all legal work and strategic decisions are handled by qualified solicitors.'
    },
    {
      question: 'What areas do you cover geographically?',
      answer: 'We serve clients throughout the region and can handle cases across multiple jurisdictions. For certain practice areas, we also work with clients remotely. Contact us to discuss your specific location and legal needs.'
    },
    {
      question: 'How do I know if I have a strong case?',
      answer: 'During your free initial consultation, we will evaluate the merits of your case based on the facts, evidence, and applicable law. We will provide an honest assessment of your chances of success and recommend the best course of action.'
    },
    {
      question: 'Can you help with urgent legal matters?',
      answer: 'Yes, we offer 24/7 emergency support for urgent legal situations. If you need immediate assistance, call our emergency hotline and one of our solicitors will respond promptly to address your urgent legal needs.'
    }
  ];

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-20 bg-off-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-4xl font-heading font-bold text-charcoal mb-4">
            Frequently <span className="text-gold">Asked Questions</span>
          </h2>
          <div className="w-24 h-1 bg-burgundy mx-auto mb-6" />
          <p className="text-lg text-graphite leading-relaxed">
            Find answers to common questions about our legal services, processes, and how we can help you.
          </p>
        </div>

        {/* FAQ List */}
        <div className="max-w-4xl mx-auto">
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="bg-white rounded-lg border border-stone-grey overflow-hidden hover:shadow-md transition-shadow duration-300"
              >
                {/* Question */}
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full flex items-start justify-between gap-4 p-6 text-left hover:bg-off-white/50 transition-colors"
                  aria-expanded={openIndex === index}
                >
                  <h3 className="text-lg font-heading font-bold text-charcoal pr-4">
                    {faq.question}
                  </h3>
                  <div className="flex-shrink-0 bg-burgundy/10 w-8 h-8 rounded-full flex items-center justify-center">
                    {openIndex === index ? (
                      <Minus className="text-burgundy" size={20} />
                    ) : (
                      <Plus className="text-burgundy" size={20} />
                    )}
                  </div>
                </button>

                {/* Answer */}
                {openIndex === index && (
                  <div className="px-6 pb-6 pt-0">
                    <div className="border-t border-stone-grey pt-4">
                      <p className="text-graphite leading-relaxed">{faq.answer}</p>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Additional Help CTA */}
        <div className="mt-12 text-center">
          <p className="text-lg text-graphite mb-4">
            Still have questions? We're here to help.
          </p>
          <a
            href="#contact"
            className="inline-block bg-transparent border-2 border-burgundy text-burgundy px-8 py-4 rounded-md font-heading font-semibold hover:bg-burgundy hover:text-off-white transition-all duration-300"
          >
            Contact Us Today
          </a>
        </div>
      </div>
    </section>
  );
};

export default FAQ;

