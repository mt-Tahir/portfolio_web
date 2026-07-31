import { motion } from "framer-motion";
import {
  Brain,
  Coffee,
  Moon,
  Code,
  GraduationCap,
  Trophy,
  Globe,
  Briefcase,
} from "lucide-react";

const FUN_FACTS = [
  { icon: Brain, label: "Love AI", color: "text-primary" },
  { icon: Moon, label: "Night Coder", color: "text-secondary" },
  { icon: Coffee, label: "Coffee Drinker", color: "text-orange-400" },
  { icon: Code, label: "Problem Solver", color: "text-accent" },
];

const STATS = [
  { icon: Briefcase, value: "50+", label: "Projects Completed" },
  { icon: Trophy, value: "5+ Years", label: "Experience" },
  { icon: Globe, value: "20+", label: "Happy Clients" },
  { icon: GraduationCap, value: "10+", label: "Certifications" },
];

const EDUCATION = [
  { degree: "AI & Machine Learning", school: "Coursera", year: "2022" },
  { degree: "Full Stack Web Dev", school: "Online", year: "2021" },
];

export function About() {
  return (
    <section id="about" className="py-24 bg-muted/30">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="flex flex-col lg:flex-row gap-16">
          {/* LEFT SIDE: Visuals & Facts */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex-1 space-y-8"
          >
            <div className="relative rounded-2xl overflow-hidden aspect-[4/5] max-h-[600px] mx-auto lg:mx-0 w-full max-w-md gradient-border p-1">
              <div className="w-full h-full rounded-xl overflow-hidden bg-background">
                <img
                  src="/profile.png"
                  alt="M. Tahir"
                  className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent pointer-events-none" />

              <div className="absolute bottom-6 left-6 right-6 flex flex-wrap gap-2 justify-center">
                <span className="px-3 py-1 text-xs font-semibold rounded-full glass bg-background/50">
                  🇵🇰 Pakistan
                </span>
                <span className="px-3 py-1 text-xs font-semibold rounded-full glass bg-background/50">
                  🚀 5+ Years
                </span>
                <span className="px-3 py-1 text-xs font-semibold rounded-full glass bg-background/50">
                  💻 50+ Projects
                </span>
                <span className="px-3 py-1 text-xs font-semibold rounded-full glass bg-background/50">
                  🗣️ Urdu / English
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 max-w-md mx-auto lg:mx-0">
              {FUN_FACTS.map((fact, idx) => {
                const Icon = fact.icon;
                return (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1 }}
                    className="flex flex-col items-center justify-center p-4 rounded-xl glass hover:-translate-y-1 transition-transform"
                  >
                    <Icon size={24} className={`${fact.color} mb-2`} />
                    <span className="text-xs font-bold text-foreground">
                      {fact.label}
                    </span>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* RIGHT SIDE: Content */}
          <div className="flex-1 flex flex-col justify-center">
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider mb-4 border border-primary/20">
                About Me
              </span>
              <h3 className="text-3xl md:text-4xl lg:text-5xl font-extrabold mb-6 leading-tight">
                Passionate Developer & <br />
                <span className="gradient-text">AI Innovator</span>
              </h3>

              <div className="space-y-4 text-base md:text-lg text-muted-foreground mb-8">
                <p>
                  I am a dedicated AI Engineer and Software Developer with a
                  deep passion for building intelligent systems. I specialize in
                  turning complex problems into elegant, automated solutions.
                </p>
                <p>
                  From high-performance desktop software to cutting-edge
                  generative AI applications, my goal is to push the boundaries
                  of what technology can achieve. I thrive at the intersection
                  of classical software engineering and modern artificial
                  intelligence.
                </p>
              </div>

              <div className="p-6 rounded-2xl glass mb-8 border-l-4 border-l-primary">
                <div className="flex gap-4">
                  <Brain className="text-primary shrink-0 mt-1" size={24} />
                  <div>
                    <h4 className="font-bold text-foreground mb-1">
                      Career Objective
                    </h4>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      To engineer scalable AI solutions and modern web
                      applications that automate workflows, drive business
                      value, and create exceptional user experiences.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-8 mb-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
              >
                <h4 className="flex items-center gap-2 font-bold text-lg mb-4 text-foreground">
                  <GraduationCap className="text-secondary" size={20} />{" "}
                  Education
                </h4>
                <div className="space-y-4">
                  {EDUCATION.map((edu, idx) => (
                    <div
                      key={idx}
                      className="relative pl-4 border-l-2 border-border"
                    >
                      <div className="absolute w-2 h-2 bg-secondary rounded-full -left-[5px] top-2" />
                      <h5 className="font-bold text-sm text-foreground">
                        {edu.degree}
                      </h5>
                      <div className="flex items-center justify-between text-xs text-muted-foreground mt-1">
                        <span>{edu.school}</span>
                        <span className="font-medium bg-muted px-2 py-0.5 rounded">
                          {edu.year}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="grid grid-cols-2 gap-3"
              >
                {STATS.map((stat, idx) => {
                  const Icon = stat.icon;
                  return (
                    <div
                      key={idx}
                      className="glass p-4 rounded-xl text-center flex flex-col items-center justify-center"
                    >
                      <Icon className="text-accent mb-2" size={20} />
                      <span className="font-extrabold text-xl text-foreground">
                        {stat.value}
                      </span>
                      <span className="text-[10px] font-bold text-muted-foreground uppercase mt-1">
                        {stat.label}
                      </span>
                    </div>
                  );
                })}
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
