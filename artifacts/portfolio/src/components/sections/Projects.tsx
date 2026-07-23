import { motion, AnimatePresence, useMotionValue, useTransform, useSpring } from "framer-motion";
import { Github, ExternalLink, ArrowUpRight, Star, Eye, CheckCircle, Clock, Wrench } from "lucide-react";
import { useState, useRef } from "react";
import { projects, CATEGORIES, COLOR_PALETTE, type Project } from "../../data/projects";

/* ── Helpers ──────────────────────────────────────────────────────────── */
function palette(index: number) {
  return COLOR_PALETTE[index % COLOR_PALETTE.length];
}

const STATUS_STYLE: Record<string, { label: string; icon: React.ReactNode; cls: string }> = {
  "Completed":   { label: "Completed",   icon: <CheckCircle size={10} />, cls: "text-emerald-400 bg-emerald-400/10 border-emerald-400/25" },
  "In Progress": { label: "In Progress", icon: <Clock size={10} />,       cls: "text-amber-400  bg-amber-400/10  border-amber-400/25"  },
  "Maintenance": { label: "Maintenance", icon: <Wrench size={10} />,      cls: "text-blue-400   bg-blue-400/10   border-blue-400/25"   },
};

/* ── 3D tilt card ─────────────────────────────────────────────────────── */
function TiltCard({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 120, damping: 18 });
  const sy = useSpring(y, { stiffness: 120, damping: 18 });
  const rotateX = useTransform(sy, [-0.5, 0.5], [6, -6]);
  const rotateY = useTransform(sx, [-0.5, 0.5], [-6, 6]);

  return (
    <motion.div
      ref={ref}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      onMouseMove={(e) => {
        const r = ref.current?.getBoundingClientRect();
        if (!r) return;
        x.set((e.clientX - r.left) / r.width - 0.5);
        y.set((e.clientY - r.top) / r.height - 0.5);
      }}
      onMouseLeave={() => { x.set(0); y.set(0); }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ── Featured project card ───────────────────────────────────────────── */
function FeaturedCard({ project, index }: { project: Project; index: number }) {
  const [hovered, setHovered] = useState(false);
  const { glow } = palette(index);
  const status = STATUS_STYLE[project.status] ?? STATUS_STYLE["Completed"];

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.5 }}
      className="col-span-full"
    >
      <TiltCard className="group relative rounded-3xl overflow-hidden border border-white/8 cursor-pointer">
        <div
          className="relative flex flex-col lg:flex-row min-h-[340px]"
          style={{ background: "hsl(225 40% 10%)" }}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
        >
          {/* Glow bg */}
          <motion.div
            className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-3xl"
            style={{ background: `radial-gradient(ellipse at 30% 50%, ${glow}, transparent 70%)` }}
          />

          {/* Image */}
          <div className="relative lg:w-[55%] h-56 lg:h-auto overflow-hidden">
            <motion.img
              src={project.image} alt={project.title}
              className="w-full h-full object-cover"
              animate={{ scale: hovered ? 1.07 : 1 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[hsl(225_40%_10%)] hidden lg:block" />
            <div className="absolute inset-0 bg-gradient-to-t from-[hsl(225_40%_10%)] to-transparent lg:hidden" />

            {/* Featured badge */}
            <div className="absolute top-4 left-4 flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold text-white bg-gradient-to-r from-cyan-500 to-blue-600">
              <Star size={11} fill="white" /> Featured
            </div>

            {/* Year badge */}
            <div className="absolute top-4 right-4 px-2.5 py-1 rounded-full text-xs font-bold text-white/80 bg-black/40 backdrop-blur-sm border border-white/10">
              {project.year}
            </div>
          </div>

          {/* Content */}
          <div className="flex-1 p-8 lg:p-10 flex flex-col justify-center relative z-10">
            <div className="flex items-center gap-3 mb-2">
              <div className="text-xs font-bold uppercase tracking-widest text-primary">{project.category}</div>
              <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold border ${status.cls}`}>
                {status.icon} {status.label}
              </span>
            </div>
            <h4 className="text-2xl lg:text-3xl font-extrabold mb-1 text-foreground">{project.title}</h4>
            <p className="text-sm text-muted-foreground mb-1">{project.subtitle}</p>
            <p className="text-muted-foreground text-sm leading-relaxed mb-4 max-w-md">{project.description}</p>

            {/* Features */}
            {project.features.length > 0 && (
              <ul className="flex flex-col gap-1 mb-5">
                {project.features.slice(0, 4).map((f, i) => (
                  <li key={i} className="flex items-center gap-2 text-xs text-muted-foreground">
                    <span className="w-1 h-1 rounded-full bg-primary flex-shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
            )}

            <div className="flex flex-wrap gap-2 mb-8">
              {project.tech.map((t, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.3 + i * 0.05 }}
                  className="px-3 py-1 rounded-full text-xs font-semibold border border-primary/25 text-primary bg-primary/8"
                >
                  {t}
                </motion.span>
              ))}
            </div>

            <div className="flex items-center gap-4">
              <motion.a
                href={project.liveDemo || "#"}
                target={project.liveDemo && project.liveDemo !== "#" ? "_blank" : undefined}
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.96 }}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-white text-sm shadow-lg"
                style={{ background: `linear-gradient(135deg, hsl(212 80% 42%), hsl(187 100% 42%))`, boxShadow: "0 4px 20px hsl(187 100% 42% / 0.3)" }}
              >
                <ExternalLink size={15} /> Live Demo
              </motion.a>
              <motion.a
                href={project.github || "#"}
                target={project.github && project.github !== "#" ? "_blank" : undefined}
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.96 }}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm border border-border bg-background/50 backdrop-blur-sm hover:border-primary/40 transition-colors"
              >
                <Github size={15} /> GitHub
              </motion.a>
            </div>
          </div>
        </div>
      </TiltCard>
    </motion.div>
  );
}

/* ── Regular project card ────────────────────────────────────────────── */
function ProjectCard({ project, index }: { project: Project; index: number }) {
  const [hovered, setHovered] = useState(false);
  const { glow } = palette(index);
  const status = STATUS_STYLE[project.status] ?? STATUS_STYLE["Completed"];

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 40, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
      transition={{ duration: 0.45, delay: index * 0.07, ease: [0.25, 0.46, 0.45, 0.94] }}
    >
      <TiltCard className="h-full">
        <div
          className="group relative flex flex-col h-full rounded-2xl border border-white/8 overflow-hidden cursor-pointer transition-shadow duration-300"
          style={{
            background: "hsl(225 40% 10%)",
            boxShadow: hovered ? `0 20px 60px -10px ${glow}, 0 0 0 1px hsl(187 100% 42% / 0.15)` : "0 4px 24px rgba(0,0,0,0.3)",
          }}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
        >
          {/* Animated glow on hover */}
          <motion.div
            className="absolute inset-0 opacity-0 pointer-events-none rounded-2xl"
            animate={{ opacity: hovered ? 1 : 0 }}
            transition={{ duration: 0.35 }}
            style={{ background: `radial-gradient(ellipse at 50% 0%, ${glow}, transparent 60%)` }}
          />

          {/* Image */}
          <div className="relative h-48 overflow-hidden flex-shrink-0">
            <motion.img
              src={project.image} alt={project.title}
              className="w-full h-full object-cover"
              animate={{ scale: hovered ? 1.1 : 1 }}
              transition={{ duration: 0.55, ease: "easeOut" }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[hsl(225_40%_10%)] via-transparent to-transparent" />

            {/* Category chip */}
            <div className="absolute top-3 left-3">
              <span className="px-2.5 py-1 rounded-lg text-[11px] font-bold tracking-wide text-white"
                style={{ background: `linear-gradient(135deg, hsl(187 100% 42% / 0.8), hsl(212 80% 42% / 0.8))`, backdropFilter: "blur(8px)" }}>
                {project.category}
              </span>
            </div>

            {/* Year */}
            <div className="absolute top-3 right-3 px-2 py-0.5 rounded-full text-[11px] font-bold text-white/70"
              style={{ background: "rgba(0,0,0,0.5)", backdropFilter: "blur(8px)" }}>
              {project.year}
            </div>

            {/* Hover overlay arrow */}
            <motion.div
              className="absolute inset-0 flex items-center justify-center"
              animate={{ opacity: hovered ? 1 : 0 }}
              transition={{ duration: 0.2 }}
            >
              <motion.div
                className="w-12 h-12 rounded-full flex items-center justify-center text-white"
                style={{ background: `linear-gradient(135deg, hsl(212 80% 42%), hsl(187 100% 42%))`, boxShadow: "0 4px 20px hsl(187 100% 42% / 0.5)" }}
                animate={{ scale: hovered ? 1 : 0.6 }}
                transition={{ duration: 0.25, type: "spring", stiffness: 300 }}
              >
                <ArrowUpRight size={20} />
              </motion.div>
            </motion.div>
          </div>

          {/* Body */}
          <div className="p-5 flex flex-col flex-1 relative z-10">
            <div className="flex items-center justify-between mb-1">
              <h4 className="text-lg font-extrabold text-foreground group-hover:text-primary transition-colors duration-300">{project.title}</h4>
              <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold border flex-shrink-0 ml-2 ${status.cls}`}>
                {status.icon} {status.label}
              </span>
            </div>
            <p className="text-xs text-primary/80 font-semibold mb-3">{project.subtitle}</p>
            <p className="text-muted-foreground text-sm leading-relaxed flex-1 mb-4">{project.description}</p>

            {/* Tech tags */}
            <div className="flex flex-wrap gap-1.5 mb-5">
              {project.tech.slice(0, 4).map((t, i) => (
                <span key={i} className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold border border-border bg-background/60 text-muted-foreground">
                  {t}
                </span>
              ))}
              {project.tech.length > 4 && (
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold border border-primary/30 text-primary bg-primary/8">
                  +{project.tech.length - 4}
                </span>
              )}
            </div>

            {/* Buttons */}
            <div className="flex gap-2 mt-auto">
              <motion.a
                href={project.github || "#"}
                target={project.github && project.github !== "#" ? "_blank" : undefined}
                rel="noopener noreferrer"
                whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}
                className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-xs font-semibold border border-border bg-background/50 hover:border-primary/40 hover:text-primary transition-all duration-200"
              >
                <Github size={14} /> GitHub
              </motion.a>
              <motion.a
                href={project.liveDemo || "#"}
                target={project.liveDemo && project.liveDemo !== "#" ? "_blank" : undefined}
                rel="noopener noreferrer"
                whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}
                className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-xs font-semibold text-white transition-all duration-200"
                style={{ background: `linear-gradient(135deg, hsl(212 80% 42%), hsl(187 100% 42%))` }}
              >
                <ExternalLink size={14} /> Demo
              </motion.a>
            </div>
          </div>
        </div>
      </TiltCard>
    </motion.div>
  );
}

/* ── Section ──────────────────────────────────────────────────────────── */
export function Projects() {
  const [active, setActive] = useState("All");

  const filtered = active === "All" ? projects : projects.filter(p => p.category === active);
  const featured = filtered.find(p => p.featured);
  const rest = filtered.filter(p => !p.featured);

  // Index offset so color palette continues from where featured left off
  const featuredIndex = projects.findIndex(p => p.featured);

  return (
    <section id="projects" className="py-28 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-px bg-gradient-to-r from-transparent via-primary/25 to-transparent" />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-px bg-gradient-to-r from-transparent via-secondary/20 to-transparent" />
        <motion.div
          className="absolute -top-40 right-0 w-[500px] h-[500px] rounded-full opacity-5"
          style={{ background: "radial-gradient(circle, hsl(187 100% 42%), transparent 70%)" }}
          animate={{ scale: [1, 1.15, 1] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      <div className="container mx-auto px-6 lg:px-12 relative z-10">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/30 text-xs font-bold uppercase tracking-widest text-primary mb-5 glass"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
            My Work
          </motion.div>
          <h3 className="text-4xl md:text-5xl font-extrabold mb-4 tracking-tight">
            Featured{" "}
            <span className="gradient-text">Projects</span>
          </h3>
          <p className="text-muted-foreground max-w-xl mx-auto text-sm md:text-base">
            Real-world applications built with modern tech — from AI models to enterprise desktop software.
          </p>
        </motion.div>

        {/* Filter tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="flex flex-wrap justify-center gap-2 mb-14"
        >
          {CATEGORIES.map(cat => (
            <motion.button
              key={cat}
              onClick={() => setActive(cat)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              className="relative px-5 py-2 rounded-full text-sm font-semibold transition-colors duration-200 cursor-pointer"
              style={{
                color: active === cat ? "white" : "hsl(var(--muted-foreground))",
                background: active === cat ? "linear-gradient(135deg, hsl(212 80% 42%), hsl(187 100% 42%))" : "transparent",
                border: active === cat ? "1px solid transparent" : "1px solid hsl(var(--border))",
                boxShadow: active === cat ? "0 4px 20px hsl(187 100% 42% / 0.3)" : "none",
              }}
            >
              {cat}
              {active === cat && (
                <motion.div
                  layoutId="active-filter"
                  className="absolute inset-0 rounded-full -z-10"
                  style={{ background: "linear-gradient(135deg, hsl(212 80% 42%), hsl(187 100% 42%))" }}
                  transition={{ type: "spring", stiffness: 300, damping: 25 }}
                />
              )}
            </motion.button>
          ))}
        </motion.div>

        {/* Grid */}
        <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {featured && active === "All" && (
              <FeaturedCard key={featured.id} project={featured} index={featuredIndex} />
            )}
            {rest.map((p, i) => {
              const globalIndex = projects.indexOf(p);
              return <ProjectCard key={p.id} project={p} index={globalIndex} />;
            })}
          </AnimatePresence>
        </motion.div>

        {/* View all CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="text-center mt-14"
        >
          <motion.a
            href="#"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-semibold border border-border glass hover:border-primary/40 hover:text-primary transition-all duration-300 text-sm"
          >
            View All Projects on GitHub
            <ArrowUpRight size={16} />
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
