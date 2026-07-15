import { motion, useScroll, useSpring } from 'framer-motion';
import CustomCursor from './components/CustomCursor';
import Hero from './components/Hero';
import YearReveal from './components/YearReveal';
import Timeline from './components/Timeline';
import ProductShowcase from './components/ProductShowcase';
import CraftProcess from './components/CraftProcess';
import Testimonial from './components/Testimonial';
import VisitCTA from './components/VisitCTA';
import Footer from './components/Footer';

export default function App() {
  // Global scroll progress for the top loading indicator bar
  const { scrollYProgress } = useScroll();
  const scaleXSpring = useSpring(scrollYProgress, {
    stiffness: 150,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="relative min-h-screen bg-[#FAF6F0] selection:bg-[#4A0404]/10 selection:text-[#4A0404]">
      {/* Premium custom mouse cursor */}
      <CustomCursor />

      {/* Global horizontal scroll progress bar at the top */}
      <motion.div 
        className="fixed top-0 left-0 right-0 h-1 bg-[#D4AF37] origin-left z-50 shadow-[0_0_8px_rgba(212,175,55,0.4)]"
        style={{ scaleX: scaleXSpring }}
      />

      {/* Structured Sections representing the chapters */}
      <Hero />
      <YearReveal />
      <Timeline />
      <ProductShowcase />
      <CraftProcess />
      <Testimonial />
      <VisitCTA />
      <Footer />
    </div>
  );
}
