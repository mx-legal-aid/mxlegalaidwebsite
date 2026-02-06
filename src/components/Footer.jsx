import React from 'react';
import { Facebook, Twitter, Linkedin, Instagram, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    'Practice Areas': [
      { label: 'Criminal Defense', href: '#' },
      { label: 'Property Law', href: '#' },
      { label: 'Business Law', href: '#' },
      { label: 'Family Law', href: '#' },
      { label: 'Personal Injury', href: '#' },
      { label: 'Estate Planning', href: '#' }
    ],
    'Quick Links': [
      { label: 'About Us', href: '#about' },
      { label: 'Our Team', href: '#team' },
      { label: 'Case Studies', href: '#case-studies' },
      { label: 'Legal Insights', href: '#insights' },
      { label: 'Contact', href: '#contact' }
    ],
    'Resources': [
      { label: 'Client Resources', href: '#' },
      { label: 'FAQ', href: '#' },
      { label: 'Privacy Policy', href: '#' },
      { label: 'Terms of Service', href: '#' },
      { label: 'Careers', href: '#' }
    ]
  };

  return (
    <footer className="bg-charcoal text-off-white">
      {/* Main Footer Content */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-12">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-heading font-bold mb-4">
              MX <span className="text-gold">Legal Aid</span>
            </h2>
            <p className="text-stone-grey leading-relaxed mb-6">
              Providing expert legal representation with integrity, dedication, and proven results. Your trusted partner for all legal matters.
            </p>
            
            {/* Contact Info */}
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-stone-grey hover:text-gold transition-colors">
                <Phone size={18} />
                <span>(123) 456-7890</span>
              </div>
              <div className="flex items-center gap-3 text-stone-grey hover:text-gold transition-colors">
                <Mail size={18} />
                <span>info@mxlegalaid.com</span>
              </div>
              <div className="flex items-start gap-3 text-stone-grey hover:text-gold transition-colors">
                <MapPin size={18} className="mt-1 flex-shrink-0" />
                <span>123 Legal Avenue, Suite 500<br />City, State 12345</span>
              </div>
            </div>
          </div>

          {/* Footer Links */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h3 className="text-lg font-heading font-bold mb-4 text-gold">
                {title}
              </h3>
              <ul className="space-y-2">
                {links.map((link, index) => (
                  <li key={index}>
                    <a
                      href={link.href}
                      className="text-stone-grey hover:text-gold transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Social Media & Newsletter */}
        <div className="border-t border-graphite pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            {/* Social Links */}
            <div className="flex items-center gap-4">
              <span className="text-stone-grey font-semibold">Follow Us:</span>
              <div className="flex gap-3">
                <a
                  href="#"
                  className="bg-graphite p-2.5 rounded-lg hover:bg-burgundy transition-colors"
                  aria-label="Facebook"
                >
                  <Facebook size={20} />
                </a>
                <a
                  href="#"
                  className="bg-graphite p-2.5 rounded-lg hover:bg-burgundy transition-colors"
                  aria-label="Twitter"
                >
                  <Twitter size={20} />
                </a>
                <a
                  href="#"
                  className="bg-graphite p-2.5 rounded-lg hover:bg-burgundy transition-colors"
                  aria-label="LinkedIn"
                >
                  <Linkedin size={20} />
                </a>
                <a
                  href="#"
                  className="bg-graphite p-2.5 rounded-lg hover:bg-burgundy transition-colors"
                  aria-label="Instagram"
                >
                  <Instagram size={20} />
                </a>
              </div>
            </div>

            {/* Newsletter Signup */}
            <div className="flex flex-col sm:flex-row items-center gap-3">
              <input
                type="email"
                placeholder="Subscribe to our newsletter"
                className="px-4 py-2.5 rounded-lg bg-graphite border border-stone-grey/20 text-off-white placeholder:text-stone-grey focus:outline-none focus:ring-2 focus:ring-gold w-full sm:w-auto"
              />
              <button className="bg-burgundy text-off-white px-6 py-2.5 rounded-lg font-heading font-semibold hover:bg-burgundy-gold transition-colors whitespace-nowrap w-full sm:w-auto">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-graphite">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-stone-grey">
            <p>
              © {currentYear} MX Legal Aid. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              <a href="#" className="hover:text-gold transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-gold transition-colors">
                Terms of Service
              </a>
              <a href="#" className="hover:text-gold transition-colors">
                Cookie Policy
              </a>
            </div>
          </div>
          <div className="text-center md:text-left mt-4">
            <p className="text-xs text-stone-grey italic">
              Disclaimer: The information on this website is for general information purposes only. Nothing on this site should be taken as legal advice for any individual case or situation. This information is not intended to create, and receipt or viewing does not constitute, a solicitor-client relationship.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

