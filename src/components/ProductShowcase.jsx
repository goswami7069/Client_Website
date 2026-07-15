import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export default function ProductShowcase() {
  const product1Ref = useRef(null);
  const product2Ref = useRef(null);

  // Parallax scroll effects for Karachi Halwa image
  const { scrollYProgress: scrollYProduct1 } = useScroll({
    target: product1Ref,
    offset: ["start end", "end start"]
  });
  const yParallax1 = useTransform(scrollYProduct1, [0, 1], [-80, 80]);

  // Parallax scroll effects for Sev Pak image
  const { scrollYProgress: scrollYProduct2 } = useScroll({
    target: product2Ref,
    offset: ["start end", "end start"]
  });
  const yParallax2 = useTransform(scrollYProduct2, [0, 1], [80, -80]);

  return (
    <section className="bg-brand-charcoal text-[#FAF6F0] py-24 md:py-36 px-6 relative overflow-hidden">
      {/* Background radial gold glow */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-brand-gold/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-brand-saffron/5 blur-[120px] pointer-events-none" />

      {/* Title */}
      <div className="max-w-4xl mx-auto text-center mb-24 md:mb-32 relative z-10">
        <span className="text-xs tracking-[0.25em] font-mono text-brand-gold uppercase block mb-4 font-semibold">The Icons</span>
        <h2 className="font-serif text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
          Our Legendary Masterpieces
        </h2>
        <p className="font-sans text-[#FAF6F0]/70 max-w-xl mx-auto text-sm md:text-base leading-relaxed font-light">
          Taste the recipes that remain unchanged since 1901. Hand-crafted daily, requiring hours of physical devotion and the highest grade of single-source ingredients.
        </p>
      </div>

      {/* Product 1: Karachi Halwa */}
      <div ref={product1Ref} className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-24 items-center mb-32 md:mb-48 relative z-10">
        
        {/* Left: Image Container with Parallax */}
        <div className="col-span-1 md:col-span-6 flex justify-center">
          <div className="w-full max-w-lg aspect-[4/5] rounded-lg overflow-hidden relative shadow-[0_20px_50px_rgba(0,0,0,0.4)] bg-black/20">
            
            <motion.img 
              style={{ y: yParallax1 }}
              src="https://images.unsplash.com/photo-1587314168485-3236d6710814?q=80&w=800&auto=format&fit=crop" 
              alt="Golden Karachi Halwa" 
              className="absolute inset-0 w-full h-[120%] object-cover object-center filter brightness-95 contrast-105"
            />
            
            {/* Dark overlay for text readability */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
            
            {/* Placeholder tag */}
            <div className="absolute bottom-4 left-4 z-10 bg-black/70 text-[#D4AF37] px-3 py-1.5 text-xs font-mono rounded border border-[#D4AF37]/30">
              [PLACEHOLDER: Karachi Halwa, glistening translucent amber cubes, showered with pistachios]
            </div>
          </div>
        </div>

        {/* Right: Copy details */}
        <div className="col-span-1 md:col-span-6 text-left">
          <span className="text-[#D4AF37] font-mono text-xs tracking-[0.25em] uppercase block mb-4">A Taste of Royalty</span>
          
          <h3 className="font-serif text-3xl md:text-5xl font-bold text-white mb-6 leading-tight">
            Original Karachi Halwa
          </h3>
          
          <p className="font-sans text-[#FAF6F0]/80 text-base md:text-lg mb-6 leading-relaxed font-light">
            Translucent, glowing like polished amber, and perfectly chewy. Cooked for over four hours in traditional copper kadhais, 
            our Karachi Halwa is bound together with pure local desi ghee and heavily laden with hand-peeled California almonds 
            and premium green pistachios.
          </p>

          <blockquote className="border-l border-brand-gold/40 pl-4 py-1 mb-8 italic text-[#FAF6F0]/70 text-sm md:text-base font-serif">
            "A legendary sweet that has defined Chandni Chowk's flavor since the pre-partition era."
          </blockquote>

          <div className="flex space-x-6 items-center">
            <span className="text-xs font-mono tracking-widest text-[#D4AF37] uppercase">Texture: Chewy & Rich</span>
            <div className="w-1.5 h-1.5 rounded-full bg-brand-gold" />
            <span className="text-xs font-mono tracking-widest text-[#D4AF37] uppercase">Aroma: Saffron & Cardamom</span>
          </div>
        </div>
      </div>

      {/* Product 2: Sev Pak */}
      <div ref={product2Ref} className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-24 items-center relative z-10 flex-col-reverse md:flex-row">
        
        {/* Left: Copy details (takes second spot on desktop to alternate, but matches row reverse grid) */}
        <div className="col-span-1 md:col-span-6 md:order-1 text-left">
          <span className="text-[#D4AF37] font-mono text-xs tracking-[0.25em] uppercase block mb-4">Sindhi Heritage</span>
          
          <h3 className="font-serif text-3xl md:text-5xl font-bold text-white mb-6 leading-tight">
            Traditional Sev Pak
          </h3>
          
          <p className="font-sans text-[#FAF6F0]/80 text-base md:text-lg mb-6 leading-relaxed font-light">
            A celebration of Sindhi culinary artistry. Sev Pak combines unsalted crispy chickpea flour strands (sev) with a rich, 
            slow-reduced milk cake base, sugar, and green cardamom. The result is a multi-textured marvel—gloriously granular, sweet, 
            and aromatic.
          </p>

          <blockquote className="border-l border-brand-gold/40 pl-4 py-1 mb-8 italic text-[#FAF6F0]/70 text-sm md:text-base font-serif">
            "A complex harmony of textures—crunchy yet meltingly soft, sweet yet mildly nutty."
          </blockquote>

          <div className="flex space-x-6 items-center">
            <span className="text-xs font-mono tracking-widest text-[#D4AF37] uppercase">Texture: Granular & Soft</span>
            <div className="w-1.5 h-1.5 rounded-full bg-brand-gold" />
            <span className="text-xs font-mono tracking-widest text-[#D4AF37] uppercase">Aroma: Roasted Milk & Nutty</span>
          </div>
        </div>

        {/* Right: Image Container with Parallax */}
        <div className="col-span-1 md:col-span-6 md:order-2 flex justify-center">
          <div className="w-full max-w-lg aspect-[4/5] rounded-lg overflow-hidden relative shadow-[0_20px_50px_rgba(0,0,0,0.4)] bg-black/20">
            
            <motion.img 
              style={{ y: yParallax2 }}
              src="https://images.unsplash.com/photo-1505253716362-afaea1d3d1af?q=80&w=800&auto=format&fit=crop" 
              alt="Sev Pak Sweet" 
              className="absolute inset-0 w-full h-[120%] object-cover object-center filter brightness-95 contrast-105"
            />
            
            {/* Dark overlay for text readability */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
            
            {/* Placeholder tag */}
            <div className="absolute bottom-4 left-4 z-10 bg-black/70 text-[#D4AF37] px-3 py-1.5 text-xs font-mono rounded border border-[#D4AF37]/30">
              [PLACEHOLDER: Sev Pak, golden granular square slices garnished with silver leaf Vark]
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
