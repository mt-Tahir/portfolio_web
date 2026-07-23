import { motion, AnimatePresence, useMotionValue, useTransform, useSpring } from "framer-motion";
import {
  Github, ExternalLink, ArrowUpRight, Star, CheckCircle, Clock,
  Wrench, X, Code2, Cpu, Brain, Globe, Package, Monitor, Sparkles, FileText, ChevronRight
} from "lucide-react";
import { useState, useRef } from "react";
import {
  SiReact, SiNextdotjs, SiTypescript, SiJavascript, SiPython,
  SiNodedotjs, SiTailwindcss, SiFlask, SiFastapi, SiMysql, SiDocker,
  SiGit, SiGithub, SiFigma, SiAndroid, SiFlutter, SiVite, SiOpenai,
  SiGoogle, SiDotnet, SiPytorch, SiTensorflow, SiExpress
} from "react-icons/si";
import { projects, CATEGORIES, COLOR_PALETTE, type Project } from "../../data/projects";

/* ── Tech icon map ────────────────────────────────────────────────────── */
const TECH_ICONS: Record<string, React.ElementType> = {
  "react":            SiReact,
  "react native":     SiReact,
  "next.js":          SiNextdotjs,
  "next.js 15":       SiNextdotjs,
  "typescript":       SiTypescript,
  "javascript":       SiJavascript,
  "python":           SiPython,
  "node.js":          SiNodedotjs,
  "tailwind css":     SiTailwindcss,
  "tailwind":         SiTailwindcss,
  "flask":            SiFlask,
  "fastapi":          SiFastapi,
  "mysql":            SiMysql,
  "sql":              SiMysql,
  "sql server":       SiMysql,
  "docker":           SiDocker,
  "git":              SiGit,
  "github":           SiGithub,
  "figma":            SiFigma,
  "android":          SiAndroid,
  "flutter":          SiFlutter,
  "vite":             SiVite,
  "openai api":       SiOpenai,
  "gemini api":       SiGoogle,
  "google gemini":    SiGoogle,
  "google":           SiGoogle,
  ".net":             SiDotnet,
  "c#":               SiDotnet,
  "ml.net":           SiDotnet,
  "pytorch":          SiPytorch,
  "tensorflow":       SiTensorflow,
  "express":          SiExpress,
  "c++":              Cpu,
  "java":             Code2,
  "nlp":              Brain,
  "opencv":           Cpu,
  "cuda":             Cpu,
  "onnx":             Brain,
  "wpf":              Monitor,
  "winforms":         Monitor,
  "stable diffusion": Sparkles,
  "rest api":         Globe,
  "crystal reports":  FileText,
  "jszip":            Package,
};

function getTechIcon(tech: string): React.ElementType | null {
  return TECH_ICONS[tech.toLowerCase()] ?? null;
}

/* ── Helpers ──────────────────────────────────────────────────────────── */
function palette(index: number) {
  return COLOR_PALETTE[index % COLOR_PALETTE.length];
}

const STATUS_STYLE: Record<string, { label: string; icon: React.ReactNode; cls: string }> = {
  "Completed":   { label: "Completed",   icon: <CheckCircle size={10} />, cls: "text-emerald-400 bg-emerald-400/10 border-emerald-400/25" },
  "In Progress": { label: "In Progress", icon: <Clock size={10} />,       cls: "text-amber-400  bg-amber-400/10  border-amber-400/25"  },
  "Maintenance": { label: "Maintenance", icon: <Wrench size={10} />,      cls: "text-blue-400   bg-blue-400/10   border-blue-400/25"   },
};

/* ── Tech pill with icon ──────────────────────────────────────────────── */
function TechPill({ tech, size = "sm" }: { tech: string; size?: "sm" | "xs" }) {
  const Icon = getTechIcon(tech);
  const base = size === "xs"
    ? "px-2 py-0.5 text-[10px] gap-1"
    : "px-2.5 py-1 text-[11px] gap-1.5";
  return (
    <span className={`inline-flex items-center rounded-full font-semibold border border-border bg-background/60 text-muted-foreground ${base}`}>
      {Icon && <Icon className="flex-shrink-0 opacity-70" size={size === "xs" ? 10 : 12} />}
      {tech}
    </span>
  );
}

/* ── Empty state ──────────────────────────────────────────────────────── */
function EmptyState({ category }: { category: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="col-span-full flex flex-col items-center justify-center py-24 text-center"
    >
      <div className="w-20 h-20 rounded-2xl glass border border-border flex items-center justify-center mb-5">
        <Package size={32} className="text-muted-foreground/40" />
      </div>
      <h4 className="text-lg font-bold text-foreground mb-2">No projects in "{category}"</h4>
      <p className="text-muted-foreground text-sm max-w-xs">
        Projects in this category will appear here once added to the data file.
      </p>
    </motion.div>
  );
}

/* ── Project detail drawer ───────────────────────────────────────────── */
function ProjectDrawer({ project, index, onClose }: { project: Project; index: number; onClose: () => void }) {
  const { glow } = palette(index);
  const status = STATUS_STYLE[project.status] ?? STATUS_STYLE["Completed"];

  return (
    <>
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
        className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50"
        onClick={onClose}
      />

      {/* Drawer panel */}
      <motion.div
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={{ type: "spring", stiffness: 300, damping: 35 }}
        className="fixed right-0 top-0 h-full w-full max-w-xl z-50 overflow-y-auto"
        style={{ background: "hsl(225 45% 7%)", borderLeft: "1px solid rgba(255,255,255,0.07)" }}
      >
        {/* Hero image */}
        <div className="relative h-56 overflow-hidden flex-shrink-0">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover"
            loading="lazy"
            decoding="async"
          />
          <div className="absolute inset-0" style={{ background: `linear-gradient(to bottom, transparent 40%, hsl(225 45% 7%) 100%)` }} />
          <div className="absolute inset-0" style={{ background: `radial-gradient(ellipse at 50% 100%, ${glow}, transparent 70%)` }} />

          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-9 h-9 rounded-full flex items-center justify-center text-white/80 hover:text-white transition-colors"
            style={{ background: "rgba(0,0,0,0.5)", backdropFilter: "blur(8px)" }}
          >
            <X size={18} />
          </button>

          {/* Category + year */}
          <div className="absolute top-4 left-4 flex items-center gap-2">
            <span className="px-2.5 py-1 rounded-lg text-[11px] font-bold text-white"
              style={{ background: "linear-gradient(135deg, hsl(187 100% 42% / 0.8), hsl(212 80% 42% / 0.8))", backdropFilter: "blur(8px)" }}>
              {project.category}
            </span>
            <span className="px-2 py-1 rounded-lg text-[11px] font-bold text-white/70"
              style={{ background: "rgba(0,0,0,0.5)", backdropFilter: "blur(8px)" }}>
              {project.year}
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="p-7">
          {/* Title + status */}
          <div className="flex items-start justify-between gap-3 mb-3">
            <div>
              <h3 className="text-2xl font-extrabold text-foreground leading-tight">{project.title}</h3>
              <p className="text-sm text-primary/80 font-semibold mt-1">{project.subtitle}</p>
            </div>
            <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border flex-shrink-0 mt-1 ${status.cls}`}>
              {status.icon} {status.label}
            </span>
          </div>

          {/* Description */}
          <p className="text-muted-foreground text-sm leading-relaxed mb-7">{project.description}</p>

          {/* Features */}
          {project.features.length > 0 && (
            <div className="mb-7">
              <h4 className="text-xs font-bold uppercase tracking-widest text-primary mb-3">Key Features</h4>
              <ul className="space-y-2">
                {project.features.map((f, i) => (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 + i * 0.05 }}
                    className="flex items-start gap-2.5 text-sm text-muted-foreground"
                  >
                    <ChevronRight size={14} className="text-primary flex-shrink-0 mt-0.5" />
                    {f}
                  </motion.li>
                ))}
              </ul>
            </div>
          )}

          {/* Tech stack */}
          <div className="mb-8">
            <h4 className="text-xs font-bold uppercase tracking-widest text-primary mb-3">Tech Stack</h4>
            <div className="flex flex-wrap gap-2">
              {project.tech.map((t, i) => (
                <TechPill key={i} tech={t} size="sm" />
              ))}
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex gap-3">
            <motion.a
              href={project.liveDemo || "#"}
              target={project.liveDemo && project.liveDemo !== "#" ? "_blank" : undefined}
              rel="noopener noreferrer"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="flex-1 flex items-center justify-center gap-2 py-3.5 rounded-xl font-semibold text-white text-sm"
              style={{ background: "linear-gradient(135deg, hsl(212 80% 42%), hsl(187 100% 42%))", boxShadow: "0 4px 20px hsl(187 100% 42% / 0.25)" }}
            >
              <ExternalLink size={16} /> Live Demo
            </motion.a>
            <motion.a
              href={project.github || "#"}
              target={project.github && project.github !== "#" ? "_blank" : undefined}
              rel="noopener noreferrer"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="flex-1 flex items-center justify-center gap-2 py-3.5 rounded-xl font-semibold text-sm border border-border bg-background/50 hover:border-primary/40 hover:text-primary transition-all"
            >
              <Github size={16} /> GitHub
            </motion.a>
          </div>
        </div>
      </motion.div>
    </>
  );
}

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
function FeaturedCard({ project, index, onOpen }: { project: Project; index: number; onOpen: () => void }) {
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
          onClick={onOpen}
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
              loading="lazy"
              decoding="async"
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

            {/* Features preview */}
            {project.features.length > 0 && (
              <ul className="flex flex-col gap-1.5 mb-5">
                {project.features.slice(0, 4).map((f, i) => (
                  <li key={i} className="flex items-center gap-2 text-xs text-muted-foreground">
                    <ChevronRight size={13} className="text-primary flex-shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
            )}

            {/* Tech pills with icons */}
            <div className="flex flex-wrap gap-2 mb-8">
              {project.tech.map((t, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.3 + i * 0.05 }}
                >
                  <TechPill tech={t} size="sm" />
                </motion.div>
              ))}
            </div>

            <div className="flex items-center gap-4">
              <motion.a
                href={project.liveDemo || "#"}
                target={project.liveDemo && project.liveDemo !== "#" ? "_blank" : undefined}
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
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
                onClick={(e) => e.stopPropagation()}
                whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.96 }}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm border border-border bg-background/50 backdrop-blur-sm hover:border-primary/40 transition-colors"
              >
                <Github size={15} /> GitHub
              </motion.a>
              <motion.button
                onClick={onOpen}
                whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.96 }}
                className="ml-auto hidden sm:inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:text-primary/80 transition-colors"
              >
                Full Details <ArrowUpRight size={14} />
              </motion.button>
            </div>
          </div>
        </div>
      </TiltCard>
    </motion.div>
  );
}

/* ── Regular project card ────────────────────────────────────────────── */
function ProjectCard({ project, index, onOpen }: { project: Project; index: number; onOpen: () => void }) {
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
      onClick={onOpen}
      className="cursor-pointer"
    >
      <TiltCard className="h-full">
        <div
          className="group relative flex flex-col h-full rounded-2xl border border-white/8 overflow-hidden transition-shadow duration-300"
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
              loading="lazy"
              decoding="async"
              animate={{ scale: hovered ? 1.08 : 1 }}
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

            {/* Hover overlay — "View Details" */}
            <motion.div
              className="absolute inset-0 flex flex-col items-center justify-center gap-2"
              animate={{ opacity: hovered ? 1 : 0 }}
              transition={{ duration: 0.2 }}
            >
              <motion.div
                className="flex items-center gap-2 px-4 py-2 rounded-full text-white text-xs font-bold"
                style={{ background: `linear-gradient(135deg, hsl(212 80% 42%), hsl(187 100% 42%))`, boxShadow: "0 4px 20px hsl(187 100% 42% / 0.5)" }}
                animate={{ scale: hovered ? 1 : 0.7, y: hovered ? 0 : 8 }}
                transition={{ duration: 0.25, type: "spring", stiffness: 300 }}
              >
                <ArrowUpRight size={14} /> View Details
              </motion.div>
            </motion.div>
          </div>

          {/* Body */}
          <div className="p-5 flex flex-col flex-1 relative z-10">
            <div className="flex items-start justify-between gap-2 mb-1">
              <h4 className="text-base font-extrabold text-foreground group-hover:text-primary transition-colors duration-300 leading-snug">{project.title}</h4>
              <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold border flex-shrink-0 mt-0.5 ${status.cls}`}>
                {status.icon} {status.label}
              </span>
            </div>
            <p className="text-xs text-primary/80 font-semibold mb-2">{project.subtitle}</p>
            <p className="text-muted-foreground text-sm leading-relaxed flex-1 mb-4 line-clamp-3">{project.description}</p>

            {/* Tech tags with icons */}
            <div className="flex flex-wrap gap-1.5 mb-5">
              {project.tech.slice(0, 4).map((t, i) => (
                <TechPill key={i} tech={t} size="xs" />
              ))}
              {project.tech.length > 4 && (
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold border border-primary/30 text-primary bg-primary/8">
                  +{project.tech.length - 4} more
                </span>
              )}
            </div>

            {/* Buttons */}
            <div className="flex gap-2 mt-auto">
              <motion.a
                href={project.github || "#"}
                target={project.github && project.github !== "#" ? "_blank" : undefined}
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}
                className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-xs font-semibold border border-border bg-background/50 hover:border-primary/40 hover:text-primary transition-all duration-200"
              >
                <Github size={13} /> GitHub
              </motion.a>
              <motion.a
                href={project.liveDemo || "#"}
                target={project.liveDemo && project.liveDemo !== "#" ? "_blank" : undefined}
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}
                className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-xs font-semibold text-white transition-all duration-200"
                style={{ background: `linear-gradient(135deg, hsl(212 80% 42%), hsl(187 100% 42%))` }}
              >
                <ExternalLink size={13} /> Demo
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
  const [selected, setSelected] = useState<{ project: Project; index: number } | null>(null);

  const filtered = active === "All" ? projects : projects.filter(p => p.category === active);
  const featured = filtered.find(p => p.featured);
  const rest = filtered.filter(p => !p.featured);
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
            {filtered.length === 0 && <EmptyState key="empty" category={active} />}
            {featured && active === "All" && (
              <FeaturedCard
                key={featured.id}
                project={featured}
                index={featuredIndex}
                onOpen={() => setSelected({ project: featured, index: featuredIndex })}
              />
            )}
            {rest.map((p) => {
              const globalIndex = projects.indexOf(p);
              return (
                <ProjectCard
                  key={p.id}
                  project={p}
                  index={globalIndex}
                  onOpen={() => setSelected({ project: p, index: globalIndex })}
                />
              );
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

      {/* Project detail drawer */}
      <AnimatePresence>
        {selected && (
          <ProjectDrawer
            project={selected.project}
            index={selected.index}
            onClose={() => setSelected(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
