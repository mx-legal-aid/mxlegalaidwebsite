import React, { useEffect } from 'react';
import { X } from 'lucide-react';

const Modal = ({ isOpen, onClose, title, children, variant = 'default' }) => {
  useEffect(() => {
    if (!isOpen) return;
    const handleEscape = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', handleEscape);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      {/* Backdrop */}
      <button
        type="button"
        onClick={onClose}
        className="absolute inset-0 bg-charcoal/70 backdrop-blur-sm transition-opacity"
        aria-label="Close modal"
      />
      {/* Panel */}
      <div
        className={`relative w-full max-w-md rounded-xl shadow-2xl overflow-hidden ${
          variant === 'success'
            ? 'bg-off-white border-2 border-gold/40'
            : 'bg-off-white border-2 border-burgundy/30'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-6 sm:p-8">
          <div className="flex items-start justify-between gap-4 mb-4">
            <h2
              id="modal-title"
              className={`text-xl font-heading font-bold ${
                variant === 'success' ? 'text-burgundy' : 'text-charcoal'
              }`}
            >
              {title}
            </h2>
            <button
              type="button"
              onClick={onClose}
              className="flex-shrink-0 p-1 rounded-lg text-graphite hover:text-charcoal hover:bg-stone-grey/50 transition-colors"
              aria-label="Close"
            >
              <X size={24} />
            </button>
          </div>
          <div className="text-graphite leading-relaxed">{children}</div>
          <div className="mt-6 flex justify-end">
            <button
              type="button"
              onClick={onClose}
              className={`px-6 py-2.5 rounded-md font-heading font-semibold transition-all duration-300 ${
                variant === 'success'
                  ? 'bg-burgundy text-off-white hover:bg-burgundy-gold hover:shadow-lg'
                  : 'bg-charcoal text-off-white hover:bg-graphite hover:shadow-lg'
              }`}
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Modal;
