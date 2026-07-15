import { motion } from 'framer-motion';
import { Flame, Hourglass, Award, Layers } from 'lucide-react';

const steps = [
  {
    icon: Award,
    title: "1. Sourcing the Gold",
    desc: "We use only premium, single-source buffalo dairy Desi Ghee, hand-sorted California almonds, and rich green pistachios. No compromises, no exceptions."
  },
  {
    icon: Layers,
    title: "2. Heavy Brass Kadhais",
    desc: "Sweets are cooked exclusively in heavy, hand-hammered brass kadhais. The metals distribution of heat gives our mithai its legendary granular depth."
  },
  {
    icon: Flame,
    title: "3. Fire & Devotion",
    desc: "Each batch is stirred continuously by hand for over four hours. Our master confectioners read the halwa's readiness by its visual sheen and distinct aroma."
  },
  {
    icon: Hourglass,
    title: "4. Setting & Slicing",
    desc: "The molten halwa is set in heavy trays, generously showered with almonds and pistachios, and manually sliced into iconic translucent cubes."
  }
];

export default function CraftProcess() {
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    show: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.22, 1, 0.36, 1]
      }
    }
  };

  return (
    <section className="bg-[#FAF6F0] py-24 md:py-32 px-6 relative overflow-hidden border-t border-brand-gold/10">
      {/* Decorative background border */}
      <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37]/35 to-transparent" />

      {/* Header */}
      <div className="max-w-4xl mx-auto text-center mb-20 md:mb-28">
        <span className="text-xs tracking-[0.25em] font-mono text-brand-saffron uppercase block mb-4 font-semibold">The Method</span>
        <h2 className="font-serif text-4xl md:text-6xl font-bold text-brand-maroon mb-6 leading-tight">
          The Craft of Slow Confectionery
        </h2>
        <p className="font-sans text-brand-charcoal/70 max-w-xl mx-auto text-sm md:text-base leading-relaxed font-light">
          There are no short-cuts in our kitchen. We measure time in hours, not minutes, and quality by tradition, not efficiency.
        </p>
      </div>

      {/* Grid of Steps */}
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-100px" }}
        className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-6 relative z-10"
      >
        {steps.map((step, idx) => {
          const IconComponent = step.icon;
          return (
            <motion.div 
              key={idx}
              variants={itemVariants}
              className="bg-white p-8 rounded-lg border border-brand-gold/10 hover:border-brand-gold/30 hover:shadow-[0_15px_30px_rgba(74,4,4,0.03)] transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                {/* Icon wrapper with hover scale */}
                <div className="w-12 h-12 rounded-full bg-[#FAF6F0] flex items-center justify-center text-brand-maroon mb-6 group-hover:bg-brand-maroon group-hover:text-white transition-colors duration-300">
                  <IconComponent size={20} strokeWidth={1.5} />
                </div>

                <h3 className="font-serif text-xl font-semibold text-brand-maroon mb-4">{step.title}</h3>
                <p className="font-sans text-brand-charcoal/75 text-sm leading-relaxed font-light">
                  {step.desc}
                </p>
              </div>

              {/* Decorative line inside card */}
              <div className="w-8 h-[1px] bg-brand-gold/20 group-hover:w-full group-hover:bg-[#D4AF37]/50 transition-all duration-500 mt-8" />
            </motion.div>
          );
        })}
      </motion.div>

      {/* Process image banner placeholder */}
      <motion.div 
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        className="max-w-6xl mx-auto mt-20 h-64 md:h-96 rounded-lg overflow-hidden relative shadow-[0_15px_40px_rgba(74,4,4,0.05)] bg-black/10 group"
      >
        <img 
          src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?q=80&w=1200&auto=format&fit=crop" 
          alt="Artisan sweets preparation banner" 
          className="w-full h-full object-cover filter brightness-[0.75]" 
        />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-maroon/50 to-transparent" />
        
        {/* Caption */}
        <div className="absolute bottom-6 left-6 right-6 flex flex-col md:flex-row md:justify-between md:items-end">
          <div>
            <span className="text-xs font-mono text-[#D4AF37] uppercase tracking-[0.2em] block mb-2">Our Sanctuary</span>
            <h4 className="font-serif text-2xl md:text-3xl text-white font-semibold">The 100-Year Old Kitchen</h4>
          </div>
          <span className="text-[10px] font-mono text-white/80 bg-black/40 px-3 py-1.5 rounded border border-white/20 mt-4 md:mt-0 max-w-max">
            [PLACEHOLDER: Panoramic shot of massive steaming brass kadhais over coal stoves]
          </span>
        </div>
      </motion.div>

    </section>
  );
}
