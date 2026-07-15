export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-brand-charcoal text-[#FAF6F0]/65 py-12 px-6 border-t border-brand-gold/10 relative z-10">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center space-y-6 md:space-y-0">
        
        {/* Logo & Year */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left">
          <h4 className="font-serif text-lg font-semibold text-white tracking-widest uppercase mb-1">
            Chaina Ram Sindhi Halwai
          </h4>
          <p className="font-sans text-xs font-light">
            © {currentYear} Chaina Ram. All Rights Reserved. Estd. 1901.
          </p>
        </div>

        {/* Heritage Badge */}
        <div className="flex items-center space-x-3 text-brand-gold font-serif italic text-xs tracking-wider">
          <div className="w-8 h-[1px] bg-brand-gold/30" />
          <span>Four Generations of Pure Sweetness</span>
          <div className="w-8 h-[1px] bg-brand-gold/30" />
        </div>

        {/* Social Icons Placeholders */}
        <div className="flex space-x-6 text-xs font-mono tracking-widest uppercase text-[#FAF6F0]/50">
          <a href="#instagram" className="hover:text-brand-gold transition-colors duration-300 clickable">Instagram</a>
          <a href="#facebook" className="hover:text-brand-gold transition-colors duration-300 clickable">Facebook</a>
          <a href="#reviews" className="hover:text-brand-gold transition-colors duration-300 clickable">TripAdvisor</a>
        </div>

      </div>
    </footer>
  );
}
