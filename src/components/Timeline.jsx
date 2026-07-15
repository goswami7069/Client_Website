import { useRef } from 'react';
import { motion, useScroll } from 'framer-motion';

const generations = [
  {
    year: "1901",
    gen: "1st Generation",
    name: "L Lala Chaina Ram Giddu",
    role: "The Visionary Founder",
    story: "Armed with ancient Sindhi recipes, he migrated to Delhi and introduced the majestic Karachi Halwa, slow-cooked in pure Desi Ghee over traditional coal fires.",
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=600&auto=format&fit=crop",
    placeholderText: "[PLACEHOLDER: Old sepia portrait of Lala Chaina Ram]"
  },
  {
    year: "1947",
    gen: "2nd Generation",
    name: "Lala Hari Giddu",
    role: "The Custodian of Resilience",
    story: "Guided the business through the turbulence of Partition, preserving the secret spice blend notebook and solidifying the Fatehpuri shop as an Old Delhi institution.",
    image: "https://images.unsplash.com/photo-1540808221323-c9737326590b?q=80&w=600&auto=format&fit=crop",
    placeholderText: "[PLACEHOLDER: Mid-century photo of the Fatehpuri shop counter]"
  },
  {
    year: "1978",
    gen: "3rd Generation",
    name: "Shri Pradeep Giddu",
    role: "The Quality Purist",
    story: "Expanded production capacity by introducing modern brass equipment, refusing to compromise on the slow-stirring craftsmanship that gives the sweets their signature chew.",
    image: "https://images.unsplash.com/photo-1601004890684-d8cbf643f5f2?q=80&w=600&auto=format&fit=crop",
    placeholderText: "[PLACEHOLDER: Brass Kadhai hot halwa being prepared, 1980s]"
  },
  {
    year: "2010",
    gen: "4th Generation",
    name: "Kunal Giddu & Family",
    role: "The Modern Custodians",
    story: "Presently carrying the heritage forward, introducing premium artisanal packaging and luxury corporate gifting while honoring the 124-year-old shop front in Old Delhi.",
    image: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?q=80&w=600&auto=format&fit=crop",
    placeholderText: "[PLACEHOLDER: Modern portrait of the current Giddu family owners]"
  }
];

export default function Timeline() {
  const containerRef = useRef(null);
  
  // Track scroll inside the timeline container
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"]
  });

  return (
    <section ref={containerRef} className="relative w-full bg-[#FAF6F0] py-24 md:py-32 px-6 overflow-hidden">
      {/* Decorative Headers */}
      <div className="max-w-4xl mx-auto text-center mb-20 md:mb-28">
        <span className="text-xs tracking-[0.25em] font-mono text-brand-saffron uppercase block mb-4 font-semibold">Our Legacy</span>
        <h2 className="font-serif text-4xl md:text-6xl font-bold text-brand-maroon mb-6 leading-tight">
          A Century of Devotion
        </h2>
        <p className="font-sans text-brand-charcoal/70 max-w-xl mx-auto text-sm md:text-base leading-relaxed">
          For 124 years, the flames of our stoves have never cooled. Four generations of the Giddu family have stood at the same corner, serving the same pure taste.
        </p>
      </div>

      <div className="relative max-w-6xl mx-auto">
        
        {/* SVG Drawing Line - Left on mobile, Center on desktop */}
        <div className="absolute left-[18px] md:left-1/2 top-0 bottom-0 w-[2px] md:-translate-x-1/2 z-0">
          <svg className="w-full h-full" preserveAspectRatio="none">
            {/* Background line */}
            <line 
              x1="50%" y1="0%" x2="50%" y2="100%" 
              className="stroke-[#D4AF37]/15" 
              strokeWidth="2" 
              strokeDasharray="4 4"
            />
            {/* Animated drawing line */}
            <motion.line
              x1="50%"
              y1="0%"
              x2="50%"
              y2="100%"
              className="stroke-[#D4AF37]"
              strokeWidth="2"
              style={{ pathLength: scrollYProgress }}
            />
          </svg>
        </div>

        {/* Timeline Items */}
        <div className="space-y-20 md:space-y-32 relative z-10">
          {generations.map((gen, idx) => {
            const isEven = idx % 2 === 0;

            return (
              <div 
                key={idx} 
                className={`flex flex-col md:flex-row items-stretch ${
                  isEven ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                {/* Column 1: Card block */}
                <div className="w-full md:w-1/2 flex items-center justify-center pl-10 md:pl-0 md:px-12">
                  <motion.div
                    initial={{ opacity: 0, x: isEven ? -40 : 40, y: 20 }}
                    whileInView={{ opacity: 1, x: 0, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                    className="w-full bg-white p-6 md:p-8 rounded-lg shadow-[0_10px_30px_rgba(74,4,4,0.03)] border border-brand-gold/10 hover:border-brand-gold/30 transition-all duration-500 relative group"
                  >
                    {/* Glowing gold border accent on hover */}
                    <div className="absolute inset-0 rounded-lg border border-[#D4AF37]/0 group-hover:border-[#D4AF37]/45 transition-all duration-500 pointer-events-none" />

                    {/* Timeline dot indicator overlay */}
                    <div className="absolute left-[-32px] md:left-auto md:right-[-42px] top-8 w-4 h-4 rounded-full bg-brand-cream border-2 border-[#D4AF37] z-20 group-hover:bg-[#4A0404] transition-colors duration-300 md:group-hover:scale-125
                      ${isEven ? 'md:right-[-50px]' : 'md:left-[-50px]'}
                    " />

                    <div className="flex justify-between items-center mb-4">
                      <span className="text-[#D4AF37] font-mono text-2xl font-bold tracking-wider">{gen.year}</span>
                      <span className="text-xs tracking-[0.2em] font-mono text-[#D97706] uppercase bg-[#D97706]/10 px-2.5 py-1 rounded">
                        {gen.gen}
                      </span>
                    </div>

                    <h3 className="font-serif text-2xl font-semibold text-brand-maroon mb-1">{gen.name}</h3>
                    <p className="text-xs font-mono text-brand-charcoal/50 uppercase tracking-widest mb-4">{gen.role}</p>
                    <p className="font-sans text-brand-charcoal/80 text-sm md:text-base leading-relaxed font-light">
                      {gen.story}
                    </p>
                  </motion.div>
                </div>

                {/* Column 2: Spacer for timeline line on desktop */}
                <div className="hidden md:flex md:w-0 relative justify-center items-center">
                  {/* Central Node */}
                  <div className="w-4 h-4 rounded-full bg-[#FAF6F0] border-2 border-brand-gold z-10" />
                </div>

                {/* Column 3: Image block */}
                <div className="w-full md:w-1/2 flex items-center justify-center pl-10 md:pl-0 mt-6 md:mt-0 md:px-12">
                  <motion.div
                    initial={{ opacity: 0, x: isEven ? 40 : -40, y: 20 }}
                    whileInView={{ opacity: 1, x: 0, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                    className="w-full h-64 md:h-80 rounded-lg overflow-hidden relative shadow-[0_15px_35px_rgba(0,0,0,0.07)] group"
                  >
                    <img 
                      src={gen.image} 
                      alt={gen.name} 
                      className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700" 
                    />
                    
                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#4A0404]/70 to-transparent mix-blend-multiply opacity-40 group-hover:opacity-20 transition-opacity duration-500" />
                    
                    {/* Placeholder Label */}
                    <div className="absolute bottom-3 left-3 bg-black/60 text-[#D4AF37] px-2.5 py-1 text-[10px] font-mono rounded border border-[#D4AF37]/30">
                      {gen.placeholderText}
                    </div>
                  </motion.div>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
