import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowRight, Mail, Sparkles, Code2, Brain, Cpu } from "lucide-react";
import { useState, useEffect, useRef } from "react";

const ROLES = [
  "AI Engineer",
  "Software Developer",
  "ML Specialist",
  "Web Developer",
  "Automation Expert",
];

function TypedText() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [deleting, setDeleting] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) {
      const t = setTimeout(() => setPaused(false), 1400);
      return () => clearTimeout(t);
    }
    const current = ROLES[roleIndex];
    if (!deleting) {
      if (displayed.length < current.length) {
        const t = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 70);
        return () => clearTimeout(t);
      } else {
        setPaused(true);
        setDeleting(true);
      }
    } else {
      if (displayed.length > 0) {
        const t = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 40);
        return () => clearTimeout(t);
      } else {
        setDeleting(false);
        setRoleIndex((prev) => (prev + 1) % ROLES.length);
      }
    }
  }, [displayed, deleting, roleIndex, paused]);

  return (
    <span className="gradient-text">
      {displayed}
      <span className="animate-pulse text-primary">|</span>
    </span>
  );
}

function CountUp({ target, suffix = "" }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          let start = 0;
          const step = Math.ceil(target / 40);
          const interval = setInterval(() => {
            start += step;
            if (start >= target) {
              setCount(target);
              clearInterval(interval);
            } else {
              setCount(start);
            }
          }, 40);
        }
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target]);

  return (
    <div ref={ref} className="text-3xl md:text-4xl font-extrabold text-foreground">
      {count}{suffix}
    </div>
  );
}

const floatingBadges = [
  { icon: Brain, label: "AI / ML", color: "from-cyan-500/20 to-blue-500/20 border-cyan-500/30", x: "-110%", y: "10%", delay: 0 },
  { icon: Code2, label: "React & Next.js", color: "from-purple-500/20 to-violet-500/20 border-purple-500/30", x: "110%", y: "20%", delay: 0.2 },
  { icon: Cpu, label: ".NET / WPF", color: "from-blue-500/20 to-indigo-500/20 border-blue-500/30", x: "-95%", y: "75%", delay: 0.4 },
  { icon: Sparkles, label: "Gen AI / LLMs", color: "from-pink-500/20 to-purple-500/20 border-pink-500/30", x: "100%", y: "72%", delay: 0.6 },
];

export function Hero() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 60, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 60, damping: 20 });
  const rotateY = useTransform(springX, [-300, 300], [-8, 8]);
  const rotateX = useTransform(springY, [-300, 300], [8, -8]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left - rect.width / 2);
    mouseY.set(e.clientY - rect.top - rect.height / 2);
  };
  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden">

      {/* Aurora background orbs - precise positions, not random */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <motion.div
          className="absolute w-[600px] h-[600px] rounded-full"
          style={{
            background: "radial-gradient(circle, hsl(187 100% 42% / 0.18) 0%, transparent 70%)",
            top: "-10%", left: "-5%",
          }}
          animate={{ scale: [1, 1.15, 1], opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute w-[500px] h-[500px] rounded-full"
          style={{
            background: "radial-gradient(circle, hsl(291 64% 42% / 0.16) 0%, transparent 70%)",
            top: "30%", right: "-8%",
          }}
          animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.9, 0.5] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        />
        <motion.div
          className="absolute w-[400px] h-[400px] rounded-full"
          style={{
            background: "radial-gradient(circle, hsl(212 80% 42% / 0.14) 0%, transparent 70%)",
            bottom: "5%", left: "30%",
          }}
          animate={{ scale: [1, 1.1, 1], opacity: [0.4, 0.8, 0.4] }}
          transition={{ duration: 11, repeat: Infinity, ease: "easeInOut", delay: 4 }}
        />

        {/* Dot grid */}
        <svg className="absolute inset-0 w-full h-full opacity-[0.04]" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="dots" x="0" y="0" width="30" height="30" patternUnits="userSpaceOnUse">
              <circle cx="1.5" cy="1.5" r="1.5" fill="currentColor" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#dots)" />
        </svg>
      </div>

      <div className="container mx-auto px-6 lg:px-12 relative z-10 flex flex-col-reverse lg:flex-row items-center gap-12 lg:gap-20 py-12">

        {/* Left: Text */}
        <div className="flex-1 text-center lg:text-left max-w-2xl mx-auto lg:mx-0">

          {/* Pill badge */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass border border-primary/30 text-sm text-primary font-medium mb-6"
          >
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            Available for Freelance Work
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-5xl md:text-6xl xl:text-7xl font-extrabold leading-[1.1] mb-4 tracking-tight"
          >
            Hi, I'm{" "}
            <span className="gradient-text">MT Dev</span>
          </motion.h1>

          {/* Typed role */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-2xl md:text-3xl font-bold mb-6 h-10"
          >
            <TypedText />
          </motion.div>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-base md:text-lg text-muted-foreground mb-10 leading-relaxed"
          >
            Building AI-powered applications, desktop software, web apps, and
            intelligent automation solutions that turn ideas into reality.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mb-14"
          >
            <a
              href="#projects"
              data-testid="button-view-projects"
              className="group relative inline-flex items-center gap-2 px-8 py-4 rounded-full font-semibold text-white overflow-hidden shadow-lg shadow-primary/25 transition-all duration-300 hover:scale-105 hover:shadow-primary/40"
              style={{ background: "linear-gradient(135deg, hsl(212 80% 42%), hsl(187 100% 42%))" }}
            >
              <span className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity" />
              <span className="relative">View Projects</span>
              <ArrowRight size={18} className="relative group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="#contact"
              data-testid="button-contact"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-semibold border border-border bg-background/50 backdrop-blur-sm transition-all duration-300 hover:scale-105 hover:border-primary/50 hover:bg-primary/5"
            >
              <Mail size={18} />
              <span>Contact Me</span>
            </a>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.55 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-8 border-t border-border/40"
          >
            {[
              { value: 5, suffix: "+", label: "Years Experience" },
              { value: 50, suffix: "+", label: "Projects Done" },
              { value: 20, suffix: "+", label: "Happy Clients" },
              { value: 15, suffix: "+", label: "Technologies" },
            ].map((stat, i) => (
              <div key={i} className="text-center lg:text-left">
                <CountUp target={stat.value} suffix={stat.suffix} />
                <div className="text-xs text-muted-foreground mt-1 font-medium uppercase tracking-wider">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right: Photo with 3D tilt + floating badges */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="relative flex-shrink-0 flex items-center justify-center"
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
        >
          {/* Floating badges */}
          {floatingBadges.map((badge, i) => {
            const Icon = badge.icon;
            return (
              <motion.div
                key={i}
                className={`absolute hidden lg:flex items-center gap-2 px-3 py-2 rounded-xl glass bg-gradient-to-br ${badge.color} border text-xs font-semibold whitespace-nowrap z-20`}
                style={{ left: badge.x, top: badge.y }}
                initial={{ opacity: 0, scale: 0.7 }}
                animate={{ opacity: 1, scale: 1, y: [0, -6, 0] }}
                transition={{
                  opacity: { delay: 0.8 + badge.delay, duration: 0.4 },
                  scale: { delay: 0.8 + badge.delay, duration: 0.4 },
                  y: { delay: badge.delay, duration: 3.5, repeat: Infinity, ease: "easeInOut" },
                }}
              >
                <Icon size={14} className="text-primary" />
                {badge.label}
              </motion.div>
            );
          })}

          {/* 3D tilt card */}
          <motion.div
            style={{ rotateY, rotateX, transformStyle: "preserve-3d" }}
            className="relative"
          >
            {/* Outer glow ring */}
            <motion.div
              className="absolute inset-0 rounded-full blur-2xl"
              style={{ background: "linear-gradient(135deg, hsl(187 100% 42% / 0.4), hsl(291 64% 42% / 0.3))" }}
              animate={{ scale: [1, 1.08, 1], opacity: [0.6, 1, 0.6] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            />

            {/* Animated spinning gradient border */}
            <div className="relative w-64 h-64 md:w-80 md:h-80 p-[3px] rounded-full"
              style={{ background: "linear-gradient(135deg, hsl(187 100% 42%), hsl(291 64% 42%), hsl(212 80% 42%), hsl(187 100% 42%))", backgroundSize: "300% 300%" }}
            >
              <motion.div
                className="absolute inset-0 rounded-full"
                style={{ background: "conic-gradient(from 0deg, hsl(187 100% 42%), hsl(291 64% 42%), hsl(212 80% 42%), hsl(187 100% 42%))" }}
                animate={{ rotate: 360 }}
                transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
              />
              <div className="relative w-full h-full rounded-full bg-background overflow-hidden z-10 border-4 border-background">
                <img
                  src="/profile.png"
                  alt="MT Dev Profile"
                  className="w-full h-full object-cover object-top"
                  data-testid="img-profile"
                />
              </div>
            </div>

            {/* Online badge */}
            <motion.div
              className="absolute bottom-4 right-4 z-20 flex items-center gap-1.5 px-3 py-1.5 rounded-full glass border border-green-500/30 text-xs font-semibold text-green-400"
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.2, type: "spring", stiffness: 200 }}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
              Open to Work
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted-foreground"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
      >
        <span className="text-xs uppercase tracking-widest">Scroll</span>
        <motion.div
          className="w-5 h-8 rounded-full border border-border flex items-start justify-center p-1"
          animate={{}}
        >
          <motion.div
            className="w-1 h-2 rounded-full bg-primary"
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          />
        </motion.div>
      </motion.div>
    </section>
  );
}
