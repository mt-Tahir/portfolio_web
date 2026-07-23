import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowRight, Mail, Sparkles, Code2, Brain, Cpu, Zap, Globe, FileText } from "lucide-react";
import { useState, useEffect, useRef, useCallback } from "react";
import { SiGithub } from "react-icons/si";
import { FaLinkedin, FaTwitter, FaWhatsapp } from "react-icons/fa";

/* ── Typed cycling text ─────────────────────────────────────────────── */
const ROLES = ["AI Engineer", "Software Developer", "ML Specialist", "Web Developer", "Automation Expert"];

function TypedText() {
  const [idx, setIdx] = useState(0);
  const [chars, setChars] = useState("");
  const [deleting, setDeleting] = useState(false);
  const [pause, setPause] = useState(false);

  useEffect(() => {
    if (pause) { const t = setTimeout(() => { setPause(false); }, 1200); return () => clearTimeout(t); }
    const full = ROLES[idx];
    if (!deleting) {
      if (chars.length < full.length) { const t = setTimeout(() => setChars(full.slice(0, chars.length + 1)), 65); return () => clearTimeout(t); }
      setPause(true); setDeleting(true);
    } else {
      if (chars.length > 0) { const t = setTimeout(() => setChars(chars.slice(0, -1)), 35); return () => clearTimeout(t); }
      setDeleting(false); setIdx(p => (p + 1) % ROLES.length);
    }
    return undefined;
  }, [chars, deleting, idx, pause]);

  return (
    <span className="gradient-text font-extrabold">
      {chars}<motion.span animate={{ opacity: [1, 0, 1] }} transition={{ duration: 0.8, repeat: Infinity }} className="text-primary">|</motion.span>
    </span>
  );
}

/* ── Count-up ────────────────────────────────────────────────────────── */
function CountUp({ target, suffix = "" }: { target: number; suffix?: string }) {
  const [n, setN] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const done = useRef(false);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !done.current) {
        done.current = true;
        let v = 0; const step = Math.max(1, Math.ceil(target / 50));
        const id = setInterval(() => { v = Math.min(v + step, target); setN(v); if (v >= target) clearInterval(id); }, 30);
      }
    }, { threshold: 0.5 });
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, [target]);
  return <span ref={ref}>{n}{suffix}</span>;
}

/* ── Orbiting particle ──────────────────────────────────────────────── */
function OrbitDot({ radius, duration, delay, size, color }: { radius: number; duration: number; delay: number; size: number; color: string }) {
  return (
    <motion.div
      className="absolute left-1/2 top-1/2 rounded-full pointer-events-none"
      style={{ width: size, height: size, marginLeft: -size / 2, marginTop: -size / 2, background: color, boxShadow: `0 0 ${size * 3}px ${color}` }}
      animate={{ rotate: 360 }}
      transition={{ duration, repeat: Infinity, ease: "linear", delay }}
      transformTemplate={(_v, generated) => `${generated} translateX(${radius}px)`}
    />
  );
}

/* ── Floating badge ─────────────────────────────────────────────────── */
const BADGES = [
  { icon: Brain,  label: "AI / ML",        pos: { top: "8%",  left: "-130px" }, color: "from-cyan-500/10 to-blue-600/10 border-cyan-500/25", delay: 0.9 },
  { icon: Code2,  label: "React & Next",   pos: { top: "12%", right: "-140px" }, color: "from-violet-500/10 to-purple-600/10 border-violet-400/25", delay: 1.1 },
  { icon: Globe,  label: "Web Dev",        pos: { bottom: "22%", left: "-120px" }, color: "from-blue-500/10 to-indigo-600/10 border-blue-400/25", delay: 1.3 },
  { icon: Sparkles, label: "Gen AI / LLMs", pos: { bottom: "18%", right: "-130px" }, color: "from-pink-500/10 to-rose-600/10 border-pink-400/25", delay: 1.5 },
  { icon: Cpu,    label: ".NET Desktop",   pos: { top: "50%",  left: "-145px" }, color: "from-emerald-500/10 to-teal-600/10 border-emerald-400/25", delay: 1.7 },
  { icon: Zap,    label: "Automation",     pos: { top: "50%",  right: "-135px" }, color: "from-amber-500/10 to-orange-600/10 border-amber-400/25", delay: 1.9 },
];

/* ── Canvas particles ───────────────────────────────────────────────── */
function ParticleCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);
  const anim = useRef<number>(0);

  const run = useCallback(() => {
    const c = ref.current; if (!c) return;
    const ctx = c.getContext("2d")!;
    const W = c.width = c.offsetWidth;
    const H = c.height = c.offsetHeight;
    const dots = Array.from({ length: 55 }, () => ({
      x: Math.random() * W, y: Math.random() * H,
      vx: (Math.random() - 0.5) * 0.35, vy: (Math.random() - 0.5) * 0.35,
      r: Math.random() * 1.8 + 0.4,
      a: Math.random(),
    }));
    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      dots.forEach(d => {
        d.x += d.vx; d.y += d.vy;
        if (d.x < 0) d.x = W; if (d.x > W) d.x = 0;
        if (d.y < 0) d.y = H; if (d.y > H) d.y = 0;
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(0,188,212,${d.a * 0.5})`;
        ctx.fill();
      });
      for (let i = 0; i < dots.length; i++) {
        for (let j = i + 1; j < dots.length; j++) {
          const dx = dots[i].x - dots[j].x, dy = dots[i].y - dots[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 110) {
            ctx.beginPath();
            ctx.moveTo(dots[i].x, dots[i].y);
            ctx.lineTo(dots[j].x, dots[j].y);
            ctx.strokeStyle = `rgba(0,188,212,${(1 - dist / 110) * 0.12})`;
            ctx.lineWidth = 0.6;
            ctx.stroke();
          }
        }
      }
      anim.current = requestAnimationFrame(draw);
    };
    draw();
  }, []);

  useEffect(() => {
    run();
    const ro = new ResizeObserver(run);
    if (ref.current) ro.observe(ref.current);
    return () => { if (anim.current) cancelAnimationFrame(anim.current); ro.disconnect(); };
  }, [run]);

  return <canvas ref={ref} className="absolute inset-0 w-full h-full" />;
}

/* ── Main Hero ───────────────────────────────────────────────────────── */
export function Hero() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const sx = useSpring(mouseX, { stiffness: 50, damping: 18 });
  const sy = useSpring(mouseY, { stiffness: 50, damping: 18 });
  const rotateY = useTransform(sx, [-350, 350], [-12, 12]);
  const rotateX = useTransform(sy, [-350, 350], [10, -10]);

  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      <div className="absolute inset-0 z-0 opacity-70">
        <ParticleCanvas />
      </div>

      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <motion.div
          className="absolute w-[700px] h-[700px] rounded-full"
          style={{ background: "radial-gradient(circle, hsl(187 100% 42% / 0.15) 0%, transparent 65%)", top: "-15%", left: "-10%" }}
          animate={{ scale: [1, 1.18, 1], x: [0, 30, 0], y: [0, 20, 0] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute w-[600px] h-[600px] rounded-full"
          style={{ background: "radial-gradient(circle, hsl(291 64% 42% / 0.13) 0%, transparent 65%)", top: "20%", right: "-12%" }}
          animate={{ scale: [1, 1.22, 1], x: [0, -25, 0], y: [0, 30, 0] }}
          transition={{ duration: 11, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        />
        <motion.div
          className="absolute w-[450px] h-[450px] rounded-full"
          style={{ background: "radial-gradient(circle, hsl(212 80% 50% / 0.12) 0%, transparent 65%)", bottom: "0%", left: "25%" }}
          animate={{ scale: [1, 1.14, 1], y: [0, -30, 0] }}
          transition={{ duration: 13, repeat: Infinity, ease: "easeInOut", delay: 4 }}
        />

        <svg className="absolute inset-0 w-full h-full opacity-[0.035]">
          <defs>
            <pattern id="grid" x="0" y="0" width="28" height="28" patternUnits="userSpaceOnUse">
              <circle cx="1.4" cy="1.4" r="1.4" fill="currentColor" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      <div className="container mx-auto px-6 lg:px-16 relative z-10 flex flex-col-reverse lg:flex-row items-center gap-14 lg:gap-24 py-16">
        <div className="flex-1 text-center lg:text-left max-w-2xl mx-auto lg:mx-0">
          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass border border-primary/30 text-sm text-primary font-semibold mb-7 cursor-default select-none"
          >
            <motion.span
              className="w-2 h-2 rounded-full bg-primary"
              animate={{ scale: [1, 1.5, 1], opacity: [1, 0.4, 1] }}
              transition={{ duration: 1.6, repeat: Infinity }}
            />
            Available for Freelance Work
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65, delay: 0.1 }}
            className="text-5xl md:text-6xl xl:text-7xl font-extrabold leading-[1.08] mb-5 tracking-tight"
          >
            Hi, I'm{" "}
            <motion.span
              className="gradient-text inline-block"
              animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
              transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
              style={{ backgroundSize: "200% 200%" }}
            >
              M. Tahir
            </motion.span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }}
            className="text-2xl md:text-3xl font-bold mb-7 min-h-[2.5rem]"
          >
            <TypedText />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.3 }}
            className="text-base md:text-lg text-muted-foreground mb-10 leading-relaxed"
          >
            Building AI-powered applications, desktop software, web apps, and intelligent
            automation solutions that turn complex ideas into reality.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.42 }}
            className="flex flex-wrap items-center justify-center lg:justify-start gap-4 mb-8"
          >
            <motion.a
              href="#projects"
              whileHover={{ scale: 1.06 }} whileTap={{ scale: 0.97 }}
              className="group relative inline-flex items-center gap-2 px-8 py-4 rounded-full font-semibold text-white overflow-hidden shadow-lg"
              style={{ background: "linear-gradient(135deg, hsl(212 80% 42%), hsl(187 100% 45%), hsl(212 80% 42%))", backgroundSize: "200% 100%" }}
            >
              <motion.span
                className="absolute inset-0 opacity-0 group-hover:opacity-100"
                style={{ background: "linear-gradient(135deg, hsl(187 100% 45%), hsl(291 64% 42%))" }}
                transition={{ duration: 0.3 }}
              />
              <span className="relative z-10">View Projects</span>
              <ArrowRight size={18} className="relative z-10 group-hover:translate-x-1.5 transition-transform duration-200" />
            </motion.a>
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.06, borderColor: "hsl(187 100% 42%)" }} whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-semibold border border-border bg-background/40 backdrop-blur-sm transition-colors duration-300 hover:bg-primary/8"
            >
              <Mail size={18} />
              <span>Contact Me</span>
            </motion.a>
            <motion.a
              href="#"
              whileHover={{ scale: 1.06, borderColor: "hsl(291 64% 42%)" }} whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-semibold border border-border bg-background/40 backdrop-blur-sm transition-colors duration-300 hover:bg-secondary/8"
            >
              <FileText size={18} />
              <span>Download Resume</span>
            </motion.a>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.5 }}
            className="flex items-center justify-center lg:justify-start gap-4 mb-14"
          >
            {[
              { icon: SiGithub, href: "#" },
              { icon: FaLinkedin, href: "#" },
              { icon: FaTwitter, href: "#" },
              { icon: FaWhatsapp, href: "#" }
            ].map((social, idx) => {
              const Icon = social.icon;
              return (
                <motion.a
                  key={idx}
                  href={social.href}
                  whileHover={{ scale: 1.15, color: "hsl(187 100% 42%)" }}
                  whileTap={{ scale: 0.95 }}
                  className="w-10 h-10 rounded-full glass flex items-center justify-center text-muted-foreground transition-colors hover:border-primary/50"
                >
                  <Icon size={18} />
                </motion.a>
              )
            })}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.6 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-8 border-t border-border/40"
          >
            {[
              { value: 5, suffix: "+", label: "Years Exp." },
              { value: 50, suffix: "+", label: "Projects Done" },
              { value: 20, suffix: "+", label: "Happy Clients" },
              { value: 15, suffix: "+", label: "Technologies" },
            ].map((s, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 + i * 0.1 }}
                className="text-center lg:text-left group"
              >
                <div className="text-3xl md:text-4xl font-extrabold text-foreground group-hover:gradient-text transition-all duration-300">
                  <CountUp target={s.value} suffix={s.suffix} />
                </div>
                <div className="text-xs text-muted-foreground mt-1 font-semibold uppercase tracking-wider">{s.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.9, delay: 0.25 }}
          className="relative flex-shrink-0 flex items-center justify-center"
          style={{ width: 380, height: 420 }}
          onMouseMove={e => {
            const r = e.currentTarget.getBoundingClientRect();
            mouseX.set(e.clientX - r.left - r.width / 2);
            mouseY.set(e.clientY - r.top - r.height / 2);
          }}
          onMouseLeave={() => { mouseX.set(0); mouseY.set(0); }}
        >
          {BADGES.map((b, i) => {
            const Icon = b.icon;
            return (
              <motion.div
                key={i}
                className={`absolute hidden lg:flex items-center gap-2 px-3 py-2 rounded-xl glass bg-gradient-to-br ${b.color} border text-xs font-semibold whitespace-nowrap z-20 cursor-default`}
                style={b.pos}
                initial={{ opacity: 0, scale: 0.6, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: [0, -7, 0] }}
                transition={{
                  opacity: { delay: b.delay, duration: 0.4 },
                  scale: { delay: b.delay, duration: 0.4, type: "spring", stiffness: 200 },
                  y: { delay: b.delay + 0.4, duration: 3 + i * 0.4, repeat: Infinity, ease: "easeInOut" },
                }}
                whileHover={{ scale: 1.08, transition: { duration: 0.15 } }}
              >
                <Icon size={13} className="text-primary flex-shrink-0" />
                {b.label}
              </motion.div>
            );
          })}

          <motion.div style={{ rotateY, rotateX, transformStyle: "preserve-3d" }} className="relative">
            <motion.div
              className="absolute inset-[-20px] rounded-full blur-3xl pointer-events-none"
              style={{ background: "conic-gradient(from 0deg, hsl(187 100% 42% / 0.3), hsl(291 64% 42% / 0.2), hsl(212 80% 42% / 0.25), hsl(187 100% 42% / 0.3))" }}
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
            />
            <motion.div
              className="absolute inset-[-6px] rounded-full"
              style={{ background: "conic-gradient(from 0deg, hsl(187 100% 42%), hsl(291 64% 42%), hsl(212 80% 42%), transparent, hsl(187 100% 42%))", padding: "3px" }}
              animate={{ rotate: 360 }}
              transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
            >
              <div className="w-full h-full rounded-full bg-background" />
            </motion.div>
            <motion.div
              className="absolute inset-[-16px] rounded-full border-2 border-dashed border-primary/20"
              animate={{ rotate: -360 }}
              transition={{ duration: 14, repeat: Infinity, ease: "linear" }}
            />
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <OrbitDot radius={155} duration={6} delay={0} size={8} color="hsl(187 100% 55%)" />
              <OrbitDot radius={155} duration={6} delay={3} size={6} color="hsl(291 64% 60%)" />
              <OrbitDot radius={170} duration={9} delay={1.5} size={5} color="hsl(212 80% 60%)" />
              <OrbitDot radius={170} duration={9} delay={6}   size={7} color="hsl(187 100% 65%)" />
            </div>

            <div className="relative w-64 h-64 md:w-72 md:h-72 rounded-full overflow-hidden border-4 border-background z-10 shadow-2xl">
              <motion.img
                src="/profile.png"
                alt="MT Dev"
                className="w-full h-full object-cover object-top"
                whileHover={{ scale: 1.06 }}
                transition={{ duration: 0.4 }}
              />
              <motion.div
                className="absolute inset-0 rounded-full pointer-events-none"
                style={{ background: "linear-gradient(135deg, transparent 30%, rgba(255,255,255,0.06) 50%, transparent 70%)" }}
                animate={{ x: ["-100%", "200%"] }}
                transition={{ duration: 3.5, repeat: Infinity, repeatDelay: 2, ease: "easeInOut" }}
              />
            </div>

            <motion.div
              className="absolute -bottom-2 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2 px-4 py-2 rounded-full border border-green-500/35 text-xs font-bold text-green-400 whitespace-nowrap"
              style={{ background: "hsl(142 70% 10% / 0.85)", backdropFilter: "blur(12px)" }}
              initial={{ opacity: 0, y: 12, scale: 0.8 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ delay: 1.4, type: "spring", stiffness: 180 }}
            >
              <motion.span
                className="w-2 h-2 rounded-full bg-green-400"
                animate={{ scale: [1, 1.6, 1], opacity: [1, 0.3, 1] }}
                transition={{ duration: 1.4, repeat: Infinity }}
              />
              Open to Work
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      <motion.div
        className="absolute bottom-7 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted-foreground z-10"
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2 }}
      >
        <span className="text-[10px] uppercase tracking-[0.2em] font-semibold">Scroll</span>
        <div className="w-5 h-8 rounded-full border border-border/60 flex items-start justify-center p-1">
          <motion.div
            className="w-1 h-2 rounded-full bg-primary"
            animate={{ y: [0, 13, 0], opacity: [1, 0.3, 1] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>
      </motion.div>
    </section>
  );
}
