import React, { useState } from 'react';
import { X, Send, CheckCircle2, Building, Mail, Phone, MapPin, Zap } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ContactModal: React.FC<ContactModalProps> = ({ isOpen, onClose }) => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    propertyType: 'commercial-rooftop',
    estimatedRoofArea: '2500',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/80 backdrop-blur-md"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-2xl bg-zinc-950 border border-white/20 rounded-3xl p-6 sm:p-8 shadow-2xl z-10 text-white overflow-hidden"
        >
          {/* Close button */}
          <button
            id="close-contact-modal-btn"
            onClick={onClose}
            className="absolute top-6 right-6 w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          {!submitted ? (
            <div>
              <div className="flex items-center gap-3 mb-2">
                <div className="w-8 h-8 rounded-full bg-[#0052FF] flex items-center justify-center text-white">
                  <MapPin className="w-4 h-4" />
                </div>
                <span className="text-xs font-semibold uppercase tracking-wider text-blue-400">
                  Curated Paris Tours
                </span>
              </div>
              
              <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-white mb-2">
                Explore Paris Tours
              </h3>
              <p className="text-white/70 text-sm mb-6">
                Tell us about your dream trip to Paris. From private guided walks to hidden gems and luxury culinary excursions, we curate effortless itineraries.
              </p>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-white/80 mb-1.5">
                      Your Name *
                    </label>
                    <input
                      id="contact-form-name"
                      type="text"
                      required
                      placeholder="Claire Dubois"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/15 focus:border-blue-500 focus:outline-none text-white placeholder:text-white/30 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-white/80 mb-1.5">
                      Email Address *
                    </label>
                    <input
                      id="contact-form-email"
                      type="email"
                      required
                      placeholder="claire@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/15 focus:border-blue-500 focus:outline-none text-white placeholder:text-white/30 text-sm"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-white/80 mb-1.5">
                      Phone / WhatsApp
                    </label>
                    <input
                      id="contact-form-phone"
                      type="tel"
                      placeholder="+33 6 12 34 56 78"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/15 focus:border-blue-500 focus:outline-none text-white placeholder:text-white/30 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-white/80 mb-1.5">
                      Tour Type
                    </label>
                    <select
                      id="contact-form-tour-type"
                      value={formData.propertyType}
                      onChange={(e) => setFormData({ ...formData, propertyType: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-zinc-900 border border-white/15 focus:border-blue-500 focus:outline-none text-white text-sm"
                    >
                      <option value="classic-landmarks">Classic Landmarks & Iconic Sights</option>
                      <option value="hidden-cafes">Hidden Cafés & Bohemian Walk</option>
                      <option value="culinary-wine">Culinary & Wine Masterclass</option>
                      <option value="custom-itinerary">Custom VIP Paris Itinerary</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-white/80 mb-1.5">
                    Special Requests or Travel Dates
                  </label>
                  <textarea
                    id="contact-form-message"
                    rows={3}
                    placeholder="Tell us your travel dates, group size, must-see places or dietary preferences..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/15 focus:border-blue-500 focus:outline-none text-white placeholder:text-white/30 text-sm resize-none"
                  ></textarea>
                </div>

                <div className="pt-2 flex items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-5 py-2.5 rounded-full text-sm font-medium text-white/70 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    id="submit-contact-form-btn"
                    type="submit"
                    className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-white hover:bg-neutral-100 text-black font-semibold text-sm transition-all shadow-lg hover:shadow-white/20 cursor-pointer"
                  >
                    <span>Request Tour Itinerary</span>
                    <Send className="w-4 h-4" />
                  </button>
                </div>
              </form>
            </div>
          ) : (
            <div className="py-8 text-center flex flex-col items-center">
              <div className="w-16 h-16 rounded-full bg-blue-500/20 border border-blue-500/40 text-blue-400 flex items-center justify-center mb-5">
                <CheckCircle2 className="w-9 h-9" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">
                Merci, {formData.name || 'Traveler'}!
              </h3>
              <p className="text-white/80 text-sm max-w-md mb-6 leading-relaxed">
                Your Paris tour request has been received. Our dedicated Parisian travel concierge will craft your personalized journey and reach out within 24 hours.
              </p>
              <button
                id="done-contact-modal-btn"
                onClick={handleReset}
                className="px-6 py-2.5 rounded-full bg-white text-black font-semibold text-sm hover:bg-neutral-200 transition-colors cursor-pointer"
              >
                Explore More
              </button>
            </div>
          )}

        </motion.div>
      </div>
    </AnimatePresence>
  );
};
