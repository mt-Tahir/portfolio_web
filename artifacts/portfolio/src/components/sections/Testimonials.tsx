import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Quote, ChevronLeft, ChevronRight, Star } from "lucide-react";

const TESTIMONIALS = [
  {
    name: "Ahmed Khan",
    role: "CEO, TechStart",
    quote: "M. Tahir delivered an outstanding AI chatbot that transformed our customer support. The intelligence and context-awareness of the bot exceeded our expectations.",
    initials: "AK"
  },
  {
    name: "Sarah Miller",
    role: "Startup Founder",
    quote: "The best developer I've worked with. Clean code, fast delivery, professional communication. He took our rough ideas and turned them into a polished product.",
    initials: "SM"
  },
  {
    name: "David Chen",
    role: "Product Manager",
    quote: "Built our entire SaaS dashboard from scratch. Absolutely impressive work. The performance is flawless and the UI is incredibly intuitive.",
    initials: "DC"
  },
  {
    name: "Fatima Ali",
    role: "Business Owner",
    quote: "Exceptional AI integration work. Our automation saves 40 hours per week now. Tahir understood our business needs perfectly.",
    initials: "FA"
  },
  {
    name: "James Wright",
    role: "Marketing Director",
    quote: "Top-tier React developer. Our website performance went from 40 to 98 on Lighthouse. The animations are smooth and the site feels alive.",
    initials: "JW"
  }
];

export function Testimonials() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1); // 1 for right, -1 for left

  useEffect(() => {
    const timer = setInterval(() => {
      next();
    }, 4000);
    return () => clearInterval(timer);
  }, [current]);

  const next = () => {
    setDirection(1);
    setCurrent((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const prev = () => {
    setDirection(-1);
    setCurrent((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 100 : -100,
      opacity: 0,
      scale: 0.95
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
      transition: { duration: 0.5, type: "spring" as const, stiffness: 300, damping: 30 }
    },
    exit: (direction: number) => ({
      x: direction < 0 ? 100 : -100,
      opacity: 0,
      scale: 0.95,
      transition: { duration: 0.3 }
    })
  };

  return (
    <section id="testimonials" className="py-24 overflow-hidden relative">
      <div className="absolute inset-0 bg-primary/5 pointer-events-none" />
      
      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-sm font-bold text-primary uppercase tracking-widest mb-2">Feedback</h2>
          <h3 className="text-3xl md:text-4xl font-bold">Client <span className="gradient-text">Testimonials</span></h3>
        </div>

        <div className="max-w-4xl mx-auto relative">
          <div className="min-h-[300px] relative flex items-center justify-center">
            <AnimatePresence initial={false} custom={direction} mode="wait">
              <motion.div
                key={current}
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                className="w-full glass p-8 md:p-12 rounded-3xl relative border border-border/50 shadow-2xl"
              >
                <Quote className="absolute top-8 right-8 text-primary/10 w-24 h-24 -rotate-12" />
                
                <div className="flex gap-1 text-yellow-500 mb-6">
                  {[...Array(5)].map((_, i) => <Star key={i} size={20} fill="currentColor" />)}
                </div>
                
                <p className="text-xl md:text-2xl font-medium text-foreground leading-relaxed mb-10 relative z-10">
                  "{TESTIMONIALS[current].quote}"
                </p>
                
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-full bg-gradient-to-tr from-accent to-secondary flex items-center justify-center text-white font-bold text-lg shadow-inner">
                    {TESTIMONIALS[current].initials}
                  </div>
                  <div>
                    <h4 className="font-bold text-foreground text-lg">{TESTIMONIALS[current].name}</h4>
                    <span className="text-sm font-bold text-muted-foreground uppercase tracking-wider">{TESTIMONIALS[current].role}</span>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex items-center justify-between mt-8 md:absolute md:top-1/2 md:-translate-y-1/2 md:-left-6 md:-right-6 md:mt-0">
            <button 
              onClick={prev}
              className="w-12 h-12 rounded-full glass flex items-center justify-center hover:bg-primary hover:text-white transition-colors z-20 md:-translate-x-full"
            >
              <ChevronLeft size={24} />
            </button>
            <button 
              onClick={next}
              className="w-12 h-12 rounded-full glass flex items-center justify-center hover:bg-primary hover:text-white transition-colors z-20 md:translate-x-full"
            >
              <ChevronRight size={24} />
            </button>
          </div>

          <div className="flex justify-center gap-3 mt-8">
            {TESTIMONIALS.map((_, i) => (
              <button
                key={i}
                onClick={() => {
                  setDirection(i > current ? 1 : -1);
                  setCurrent(i);
                }}
                className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                  i === current ? "bg-primary w-8" : "bg-border hover:bg-primary/50"
                }`}
                aria-label={`Go to slide ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
