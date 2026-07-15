import { motion } from 'framer-motion';
import { MapPin, Phone, Clock, MessageCircle, ExternalLink } from 'lucide-react';

export default function VisitCTA() {
  const shopAddress = "Chaina Ram Sindhi Halwai, 6539, Fatehpuri Chowk, Chandni Chowk, Near Lal Masjid, Old Delhi - 110006";
  const contactNumber = "+91 11 2392 7585";
  const whatappNumber = "919810000000"; // Placeholder for WhatsApp order line
  
  // Custom glowing pulse transition for WhatsApp CTA
  const pulseVariants = {
    animate: {
      scale: [1, 1.03, 1],
      boxShadow: [
        "0 0 0 0 rgba(217, 119, 6, 0.4)",
        "0 0 0 15px rgba(217, 119, 6, 0)",
        "0 0 0 0 rgba(217, 119, 6, 0)"
      ],
      transition: {
        duration: 2,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  };

  return (
    <section className="bg-[#FAF6F0] py-24 md:py-32 px-6 relative z-10">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-stretch">
        
        {/* Left Column: Details & CTA */}
        <div className="lg:col-span-5 flex flex-col justify-between text-left">
          <div>
            <span className="text-xs tracking-[0.25em] font-mono text-brand-saffron uppercase block mb-4 font-semibold">Visit Our Shop</span>
            
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-brand-maroon mb-8 leading-tight">
              Honoring Tradition in Fatehpuri
            </h2>

            {/* Details Cards */}
            <div className="space-y-6 mb-10">
              {/* Address */}
              <div className="flex items-start space-x-4">
                <div className="mt-1 w-10 h-10 rounded-full bg-brand-maroon/5 flex items-center justify-center text-brand-maroon shrink-0">
                  <MapPin size={18} />
                </div>
                <div>
                  <h4 className="font-serif text-sm font-semibold text-brand-maroon uppercase tracking-wider mb-1">Location</h4>
                  <p className="font-sans text-brand-charcoal/80 text-sm md:text-base leading-relaxed font-light">
                    {shopAddress}
                  </p>
                  <span className="text-xs text-brand-saffron font-mono tracking-wide mt-1 block font-medium">Nearest Metro: Chandni Chowk (Yellow Line)</span>
                </div>
              </div>

              {/* Hours */}
              <div className="flex items-start space-x-4">
                <div className="mt-1 w-10 h-10 rounded-full bg-brand-maroon/5 flex items-center justify-center text-brand-maroon shrink-0">
                  <Clock size={18} />
                </div>
                <div>
                  <h4 className="font-serif text-sm font-semibold text-brand-maroon uppercase tracking-wider mb-1">Hours</h4>
                  <p className="font-sans text-brand-charcoal/80 text-sm md:text-base font-light">
                    Open Daily: 8:00 AM — 8:30 PM
                  </p>
                  <span className="text-xs text-brand-charcoal/50 italic block mt-1">Special hours may apply during Diwali and festive seasons.</span>
                </div>
              </div>

              {/* Contact */}
              <div className="flex items-start space-x-4">
                <div className="mt-1 w-10 h-10 rounded-full bg-brand-maroon/5 flex items-center justify-center text-brand-maroon shrink-0">
                  <Phone size={18} />
                </div>
                <div>
                  <h4 className="font-serif text-sm font-semibold text-brand-maroon uppercase tracking-wider mb-1">Telephone</h4>
                  <p className="font-sans text-brand-charcoal/80 text-sm md:text-base font-light">
                    {contactNumber}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* WhatsApp Pulse CTA Button */}
          <div className="mt-auto">
            <motion.a
              href={`https://wa.me/${whatappNumber}?text=Hello%2C%20I%20would%20like%20to%20order%20some%20mithai%20for%20gifting.`}
              target="_blank"
              rel="noopener noreferrer"
              variants={pulseVariants}
              animate="animate"
              className="inline-flex items-center space-x-3 bg-brand-saffron hover:bg-brand-maroon text-white font-sans font-medium px-8 py-4 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 group clickable"
            >
              <MessageCircle size={20} className="group-hover:rotate-12 transition-transform duration-300" />
              <span className="tracking-wide">Order for Gifting & Delivery</span>
            </motion.a>
            <p className="text-[11px] font-mono text-brand-charcoal/55 mt-3 ml-2">
              *Nationwide and international shipping available for Karachi Halwa gift boxes.
            </p>
          </div>
        </div>

        {/* Right Column: Google Maps Interactive Embed */}
        <div className="lg:col-span-7 flex flex-col justify-center">
          <div className="w-full h-96 lg:h-full min-h-[400px] rounded-lg overflow-hidden relative shadow-[0_15px_45px_rgba(74,4,4,0.06)] border border-brand-gold/25 group bg-white">
            
            {/* Interactive Map Embed */}
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3500.825228514589!2d77.2201389!3d28.6589578!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cfd161d9a0d85%3A0x6b7cf4cbcfd107a7!2sChaina%20Ram%20Sindhi%20Halwai!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen="" 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 grayscale contrast-115 opacity-85 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700"
            />
            
            {/* Corner styling accents */}
            <div className="absolute top-4 left-4 z-10 bg-black/60 text-[#D4AF37] px-3 py-1.5 text-[10px] font-mono rounded border border-[#D4AF37]/30 flex items-center space-x-1.5 pointer-events-none">
              <span>[LIVE MAP] Fatehpuri Chowk, Old Delhi</span>
              <ExternalLink size={10} />
            </div>

            {/* Aesthetic Gold Framing Borders */}
            <div className="absolute inset-2 border border-brand-gold/15 pointer-events-none group-hover:border-brand-gold/35 transition-colors duration-500" />
          </div>
        </div>

      </div>
    </section>
  );
}
