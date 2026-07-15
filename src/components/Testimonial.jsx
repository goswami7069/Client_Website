import { motion } from 'framer-motion';

export default function Testimonial() {
  return (
    <section className="bg-brand-maroon text-[#FAF6F0] py-24 md:py-36 px-6 relative overflow-hidden flex flex-col justify-center items-center text-center">
      
      {/* Decorative floral or line vectors as watermark */}
      <div className="absolute inset-0 opacity-5 pointer-events-none flex items-center justify-center select-none">
        <span className="font-serif text-[40vw] text-white">”</span>
      </div>

      <div className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-brand-gold/30 to-transparent" />
      <div className="absolute bottom-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-brand-gold/30 to-transparent" />

      {/* Quote Container */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        className="max-w-4xl mx-auto relative z-10 px-4"
      >
        <span className="text-xs tracking-[0.3em] font-mono text-brand-gold uppercase block mb-8 font-semibold">The Testament</span>
        
        <p className="font-serif italic text-2xl md:text-5xl text-white leading-relaxed md:leading-normal mb-10 text-center font-medium">
          "To walk down Fatehpuri and miss the pure-ghee aroma of Chaina Ram is to leave Delhi incomplete. Their Karachi Halwa is not just a sweet; it is Old Delhi's history, tasting exactly as it did in 1901."
        </p>
        
        {/* Separator ornament */}
        <div className="w-12 h-[1px] bg-brand-gold mx-auto mb-6" />

        <h4 className="font-serif text-lg md:text-xl text-brand-gold tracking-wider font-semibold">
          The Giddu Family
        </h4>
        <span className="text-xs font-mono tracking-widest text-[#FAF6F0]/65 uppercase block mt-1">
          4th Generation Guardians of the Recipe
        </span>
      </motion.div>

    </section>
  );
}
