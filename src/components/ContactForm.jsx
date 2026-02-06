import React, { useState } from 'react';
import { Send, MapPin, Phone, Mail, Clock, CheckCircle } from 'lucide-react';
import Modal from './Modal';

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    practiceArea: '',
    message: ''
  });
  const [successModalOpen, setSuccessModalOpen] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    setFormData({ name: '', email: '', phone: '', practiceArea: '', message: '' });
    setSuccessModalOpen(true);
  };

  const practiceAreas = [
    'Criminal Defense',
    'Property Law',
    'Business Law',
    'Family Law',
    'Personal Injury',
    'Estate Planning',
    'Other'
  ];

  return (
    <section id="contact" className="py-20 bg-white overflow-x-hidden">
      <div className="container mx-auto px-4 sm:px-5 max-w-full box-border">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-4xl font-heading font-bold text-charcoal mb-4">
            Get in <span className="text-burgundy">Touch</span>
          </h2>
          <div className="w-24 h-1 bg-gold mx-auto mb-6" />
          <p className="text-lg text-graphite leading-relaxed">
            Take the first step towards resolving your legal matter. Contact us today for a free consultation.
          </p>
        </div>

        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 min-w-0 w-full">
          {/* Contact Form */}
          <div className="bg-off-white rounded-xl border border-stone-grey p-4 sm:p-6 md:p-8 min-w-0 overflow-hidden">
            <h3 className="text-2xl font-heading font-bold text-charcoal mb-6">
              Send Us a Message
            </h3>
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Name */}
              <div>
                <label htmlFor="name" className="block text-sm font-semibold text-charcoal mb-2">
                  Full Name *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full min-w-0 px-4 py-3 rounded-lg border border-stone-grey bg-white focus:outline-none focus:ring-2 focus:ring-burgundy focus:border-transparent transition-all box-border"
                  placeholder="Your full name"
                />
              </div>

              {/* Email */}
              <div>
                <label htmlFor="email" className="block text-sm font-semibold text-charcoal mb-2">
                  Email Address *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full min-w-0 px-4 py-3 rounded-lg border border-stone-grey bg-white focus:outline-none focus:ring-2 focus:ring-burgundy focus:border-transparent transition-all box-border"
                  placeholder="your@email.com"
                />
              </div>

              {/* Phone */}
              <div>
                <label htmlFor="phone" className="block text-sm font-semibold text-charcoal mb-2">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  className="w-full min-w-0 px-4 py-3 rounded-lg border border-stone-grey bg-white focus:outline-none focus:ring-2 focus:ring-burgundy focus:border-transparent transition-all box-border"
                  placeholder="(123) 456-7890"
                />
              </div>

              {/* Practice Area */}
              <div>
                <label htmlFor="practiceArea" className="block text-sm font-semibold text-charcoal mb-2">
                  Practice Area *
                </label>
                <select
                  id="practiceArea"
                  name="practiceArea"
                  value={formData.practiceArea}
                  onChange={handleChange}
                  required
                  className="w-full min-w-0 px-4 py-3 rounded-lg border border-stone-grey bg-white focus:outline-none focus:ring-2 focus:ring-burgundy focus:border-transparent transition-all box-border max-w-full"
                >
                  <option value="">Select a practice area</option>
                  {practiceAreas.map((area, index) => (
                    <option key={index} value={area}>
                      {area}
                    </option>
                  ))}
                </select>
              </div>

              {/* Message */}
              <div>
                <label htmlFor="message" className="block text-sm font-semibold text-charcoal mb-2">
                  Message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="5"
                  className="w-full min-w-0 px-4 py-3 rounded-lg border border-stone-grey bg-white focus:outline-none focus:ring-2 focus:ring-burgundy focus:border-transparent transition-all resize-none box-border max-w-full"
                  placeholder="Tell us about your legal matter..."
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full bg-burgundy text-off-white px-8 py-4 rounded-md font-heading font-semibold hover:bg-burgundy-gold hover:shadow-xl transition-all duration-300 inline-flex items-center justify-center gap-2 group"
              >
                Send Message
                <Send className="group-hover:translate-x-1 transition-transform" size={20} />
              </button>

              <p className="text-sm text-graphite text-center">
                * All fields are required. Your information is kept strictly confidential.
              </p>
            </form>
          </div>

          {/* Success modal (simulates real submission) */}
          <Modal
            isOpen={successModalOpen}
            onClose={() => setSuccessModalOpen(false)}
            title="Message sent successfully"
            variant="success"
          >
            <div className="flex flex-col items-center text-center">
              <div className="bg-burgundy/10 w-14 h-14 rounded-full flex items-center justify-center mb-4">
                <CheckCircle className="text-burgundy" size={32} />
              </div>
              <p className="mb-2">
                Thank you for your inquiry. We will contact you shortly.
              </p>
              <p className="text-sm text-graphite">
                On a live site, this form would send your details to our team and optionally trigger a confirmation email.
              </p>
            </div>
          </Modal>

          {/* Contact Information */}
          <div className="space-y-8 min-w-0">
            {/* Office Info */}
            <div className="bg-off-white rounded-xl border border-stone-grey p-4 sm:p-6 md:p-8 min-w-0 overflow-hidden">
              <h3 className="text-2xl font-heading font-bold text-charcoal mb-6">
                Contact Information
              </h3>
              <div className="space-y-6">
                {/* Address */}
                <div className="flex items-start gap-4">
                  <div className="bg-burgundy/10 p-3 rounded-lg">
                    <MapPin className="text-burgundy" size={24} />
                  </div>
                  <div>
                    <h4 className="font-heading font-semibold text-charcoal mb-1">
                      Our Office
                    </h4>
                    <p className="text-graphite">
                      123 Legal Avenue<br />
                      Suite 500<br />
                      City, State 12345
                    </p>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-start gap-4">
                  <div className="bg-burgundy/10 p-3 rounded-lg">
                    <Phone className="text-burgundy" size={24} />
                  </div>
                  <div>
                    <h4 className="font-heading font-semibold text-charcoal mb-1">
                      Phone
                    </h4>
                    <p className="text-graphite">
                      Main: (123) 456-7890<br />
                      Emergency: (123) 456-7899
                    </p>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-4">
                  <div className="bg-burgundy/10 p-3 rounded-lg">
                    <Mail className="text-burgundy" size={24} />
                  </div>
                  <div>
                    <h4 className="font-heading font-semibold text-charcoal mb-1">
                      Email
                    </h4>
                    <p className="text-graphite">
                      info@mxlegalaid.com<br />
                      consultations@mxlegalaid.com
                    </p>
                  </div>
                </div>

                {/* Hours */}
                <div className="flex items-start gap-4">
                  <div className="bg-burgundy/10 p-3 rounded-lg">
                    <Clock className="text-burgundy" size={24} />
                  </div>
                  <div>
                    <h4 className="font-heading font-semibold text-charcoal mb-1">
                      Office Hours
                    </h4>
                    <p className="text-graphite">
                      Monday - Friday: 8:00 AM - 6:00 PM<br />
                      Saturday: 9:00 AM - 2:00 PM<br />
                      Sunday: Closed<br />
                      <span className="text-burgundy font-semibold mt-1 inline-block">
                        24/7 Emergency Support Available
                      </span>
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Response Guarantee */}
            <div className="bg-burgundy/5 border border-burgundy/10 rounded-xl p-4 sm:p-6 md:p-8 min-w-0 overflow-hidden">
              <h3 className="text-xl font-heading font-bold text-charcoal mb-4">
                Quick Response Guarantee
              </h3>
              <p className="text-graphite leading-relaxed mb-4">
                We understand that legal matters are urgent. Our team commits to responding to all inquiries within 24 hours during business days.
              </p>
              <div className="flex items-center gap-2 text-burgundy font-semibold">
                <div className="w-2 h-2 bg-burgundy rounded-full" />
                <span>Typical response time: 2-4 hours</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;

