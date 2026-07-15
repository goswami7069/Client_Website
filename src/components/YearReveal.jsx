import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export default function YearReveal() {
  const containerRef = useRef(null);
  
  // Track scroll position over this section
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  // Scroll animations for the massive "1901" watermark
  // 1901 starts small/faded, grows large and bright, then fades out as you leave
  const scale = useTransform(scrollYProgress, [0, 0.35, 0.55, 0.9], [0.6, 1.8, 1.8, 0.6]);
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.6, 0.9], [0, 1, 0.8, 0]);
  
  // Scroll animations for the text narrative that overlays or follows
  const textOpacity = useTransform(scrollYProgress, [0.35, 0.5, 0.8], [0, 1, 0]);
  const textY = useTransform(scrollYProgress, [0.35, 0.5, 0.8], [100, 0, -50]);

  return (
    <div 
      ref={containerRef} 
      className="relative w-full h-[150vh] bg-brand-cream flex flex-col justify-start items-center z-10"
    >
      {/* Sticky container that keeps elements centered while scrolling */}
      <div className="sticky top-0 w-full h-screen flex flex-col justify-center items-center overflow-hidden px-6">
        
        {/* Massive Watermark Year */}
        <motion.div
          style={{ scale, opacity }}
          className="absolute font-serif text-[22vw] font-bold text-[#D4AF37]/10 tracking-widest pointer-events-none select-none select-none z-0"
        >
          1901
        </motion.div>

        {/* Narrative Box */}
        <motion.div
          style={{ opacity: textOpacity, y: textY }}
          className="z-10 text-center max-w-2xl px-4"
        >
          <span className="text-xs tracking-[0.25em] font-mono text-brand-saffron uppercase block mb-6 font-semibold">The Genesis</span>
          
          <h2 className="font-serif text-4xl md:text-6xl font-semibold text-brand-maroon leading-tight mb-8">
            Born in the Lanes of Fatehpuri
          </h2>
          
          <p className="font-sans text-base md:text-xl text-brand-charcoal/80 leading-relaxed font-light">
            In 1901, amidst the vibrant bustle of Chandni Chowk, Lala Chaina Ram Giddu established a modest confectionery shop. 
            Armed with authentic recipes from Sindh and an unyielding commitment to purity, he introduced Old Delhi to the luxury of 
            pure desi ghee sweets—laying a foundation that would withstand more than a century of history.
          </p>
          
          <div className="w-12 h-[1px] bg-brand-gold mx-auto mt-8" />
        </motion.div>

        {/* Subtle decorative corners */}
        <div className="absolute top-10 left-10 w-6 h-6 border-t border-l border-[#D4AF37]/30" />
        <div className="absolute top-10 right-10 w-6 h-6 border-t border-r border-[#D4AF37]/30" />
        <div className="absolute bottom-10 left-10 w-6 h-6 border-b border-l border-[#D4AF37]/30" />
        <div className="absolute bottom-10 right-10 w-6 h-6 border-b border-r border-[#D4AF37]/30" />
      </div>
    </div>
  );
}
