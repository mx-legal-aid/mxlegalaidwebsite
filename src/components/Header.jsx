import React, { useState } from 'react';
import { Menu, X, Phone, Mail } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { label: 'About', href: '#about' },
    { label: 'Practice Areas', href: '#practice-details' },
    { label: 'Our Team', href: '#team' },
    { label: 'Case Studies', href: '#case-studies' },
    { label: 'Insights', href: '#insights' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-charcoal shadow-md w-full">
      {/* Top Bar */}
      <div className="bg-graphite">
        <div className="container mx-auto px-4 py-2">
          <div className="flex justify-end items-center gap-6 text-sm text-off-white">
            <a href="tel:+1234567890" className="flex items-center gap-2 hover:text-gold transition-colors">
              <Phone size={16} />
              <span>(123) 456-7890</span>
            </a>
            <a href="mailto:info@mxlegalaid.com" className="flex items-center gap-2 hover:text-gold transition-colors">
              <Mail size={16} />
              <span>info@mxlegalaid.com</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <nav className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center lg:grid lg:grid-cols-3 lg:gap-8">
          {/* Logo */}
          <a href="#" className="flex items-center">
            <h1 className="text-2xl font-heading font-bold text-off-white">
              MX <span className="text-gold">Legal Aid</span>
            </h1>
          </a>

          {/* Desktop Navigation - Centered */}
          <div className="hidden lg:flex items-center justify-center gap-4 xl:gap-6">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-off-white hover:text-gold transition-colors font-medium text-sm xl:text-base whitespace-nowrap"
              >
                {item.label}
              </a>
            ))}
          </div>

          {/* Book Consultation Button - Right Aligned */}
          <div className="hidden lg:flex justify-end">
            <a
              href="#contact"
              className="bg-burgundy text-off-white px-6 py-3 rounded-md font-heading font-semibold hover:bg-burgundy-gold hover:shadow-lg transition-all duration-300"
            >
              Book Consultation
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden text-off-white p-2"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="lg:hidden mt-4 pb-4 border-t border-graphite pt-4">
            <div className="flex flex-col gap-4">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="text-off-white hover:text-gold transition-colors font-medium py-2"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.label}
                </a>
              ))}
              <a
                href="#contact"
                className="bg-burgundy text-off-white px-6 py-3 rounded-md font-heading font-semibold text-center hover:bg-burgundy-gold transition-all duration-300"
                onClick={() => setIsMenuOpen(false)}
              >
                Book Consultation
              </a>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;

