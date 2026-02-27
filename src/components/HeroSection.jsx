import { motion } from "framer-motion";
import { ChevronDown, BookOpen, GraduationCap } from "lucide-react";

const FloatingShape = ({ className, delay = 0 }) => (
  <motion.div
    className={`absolute rounded-full opacity-20 ${className}`}
    animate={{
      y: [0, -20, 0],
      rotate: [0, 5, -5, 0],
    }}
    transition={{ duration: 6, repeat: Infinity, delay, ease: "easeInOut" }}
  />
);

const HeroSection = () => {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      <FloatingShape className="w-72 h-72 bg-primary -top-20 -left-20 blur-3xl" delay={0} />
      <FloatingShape className="w-96 h-96 bg-secondary -bottom-32 -right-32 blur-3xl" delay={2} />
      <FloatingShape className="w-48 h-48 bg-teal top-1/3 right-1/4 blur-2xl" delay={4} />

      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-6 flex flex-col items-center gap-3"
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm font-mono text-muted-foreground">
            <GraduationCap size={14} className="text-primary" />
            B.S. Computer Science · 3 Years
          </span>
          <span className="text-sm font-mono text-muted-foreground tracking-wide">
            by <span className="text-primary font-semibold">Daniel Pinzon</span>
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-5xl sm:text-6xl lg:text-8xl font-display font-bold leading-tight mb-6"
        >
          <span className="text-foreground">My CS </span>
          <span className="text-gradient">Journey</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-10"
        >
          12 courses, 36 credit hours, and three years of working through algorithms,
          databases, networks, and everything in between — a technical look back at what
          it actually took to get here.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <button
            onClick={() => document.querySelector("#courses")?.scrollIntoView({ behavior: "smooth" })}
            className="px-8 py-4 rounded-xl bg-primary text-primary-foreground font-semibold text-lg hover:scale-105 active:scale-95 transition-transform duration-200 glow-primary"
          >
            <span className="flex items-center gap-2 justify-center">
              <BookOpen size={20} />
              View Courses
            </span>
          </button>
          <button
            onClick={() => document.querySelector("#timeline")?.scrollIntoView({ behavior: "smooth" })}
            className="px-8 py-4 rounded-xl glass font-semibold text-lg hover:scale-105 active:scale-95 transition-transform duration-200"
          >
            See the Roadmap
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <ChevronDown size={28} className="text-muted-foreground" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
