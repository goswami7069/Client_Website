import { motion } from 'framer-motion';

export default function Hero() {
  const titleText = "Chaina Ram Sindhi Halwai";
  const words = titleText.split(" ");

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.3,
      },
    },
  };

  const wordVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  return (
    <section className="relative w-full h-screen flex flex-col justify-between items-center overflow-hidden bg-brand-charcoal text-[#FAF6F0] px-6 py-12">
      {/* Background Image with Ken Burns zoom effect */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <motion.div
          className="w-full h-full bg-cover bg-center filter brightness-[0.35] blur-[1px]"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1596797038530-2c107229654b?q=80&w=1600&auto=format&fit=crop')` // Warm heritage food styling
          }}
          initial={{ scale: 1.15 }}
          animate={{ scale: 1.02 }}
          transition={{
            duration: 10,
            ease: "easeOut",
            repeat: Infinity,
            repeatType: "reverse"
          }}
        />
        {/* Placeholder tag for the owner demo */}
        <div className="absolute top-4 left-4 z-10 bg-black/60 text-[#D4AF37] px-3 py-1 text-xs font-mono rounded border border-[#D4AF37]/30">
          [PLACEHOLDER: Historic 1901 Shop Frontage / Glistening Karachi Halwa Closeup]
        </div>
      </div>

      {/* Decorative top border ornament */}
      <div className="z-10 w-full max-w-5xl flex justify-between items-center border-b border-[#D4AF37]/20 pb-4">
        <span className="text-xs tracking-[0.25em] font-mono text-[#D4AF37] uppercase">Fatehpuri · Old Delhi</span>
        <div className="w-8 h-8 rounded-full border border-[#D4AF37]/40 flex items-center justify-center text-xs font-serif text-[#D4AF37]">CR</div>
        <span className="text-xs tracking-[0.25em] font-mono text-[#D4AF37] uppercase">Est. 1901</span>
      </div>

      {/* Hero Central Content */}
      <div className="z-10 text-center max-w-4xl flex-grow flex flex-col justify-center items-center">
        {/* Generational Badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="mb-6 border border-[#D4AF37] px-4 py-1.5 rounded-full bg-[#4A0404]/30 backdrop-blur-sm shadow-[0_0_15px_rgba(212,175,55,0.1)]"
        >
          <span className="text-xs tracking-[0.3em] font-mono text-[#D4AF37] uppercase font-semibold">Four Generations of Sweetness</span>
        </motion.div>

        {/* Main Title - Staggered Reveal */}
        <motion.h1
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="font-serif text-5xl md:text-8xl font-bold tracking-tight mb-6 leading-tight text-white select-none"
        >
          {words.map((word, i) => (
            <span key={i} className="inline-block overflow-hidden mr-3 md:mr-5">
              <motion.span variants={wordVariants} className="inline-block">
                {word}
              </motion.span>
            </span>
          ))}
        </motion.h1>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, delay: 1.5 }}
          className="font-serif italic text-lg md:text-2xl text-[#FAF6F0]/80 tracking-wide max-w-2xl"
        >
          "Crafting legendary Sindhi mithai in the heart of Chandni Chowk for over a century."
        </motion.p>
      </div>

      {/* Bouncing Scroll Down Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 2.2 }}
        className="z-10 flex flex-col items-center cursor-pointer select-none"
        onClick={() => window.scrollTo({ top: window.innerHeight, behavior: 'smooth' })}
      >
        <span className="text-[10px] tracking-[0.3em] font-mono text-[#D4AF37] uppercase mb-2">Scroll to Discover</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          className="w-5 h-8 border border-[#D4AF37]/50 rounded-full flex justify-center items-start p-1"
        >
          <div className="w-1 h-2 bg-[#D4AF37] rounded-full" />
        </motion.div>
      </motion.div>
    </section>
  );
}
