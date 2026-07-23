import { motion } from "framer-motion";

const EXPERIENCES = [
  {
    year: "2024 – Present",
    title: "AI Engineer & Full Stack Developer",
    company: "Freelance",
    desc: "Building AI-powered web applications and automation solutions. Integrating LLMs (GPT, Gemini) into client projects to streamline workflows.",
    tech: ["Python", "React", "Next.js", "OpenAI API", "Gemini API"]
  },
  {
    year: "2023 – 2024",
    title: "Software Developer",
    company: "Self-employed",
    desc: "Desktop and web application development in C# and .NET. Built enterprise inventory and task management systems.",
    tech: ["C#", ".NET", "WPF", "SQL Server", "React"]
  },
  {
    year: "2022 – 2023",
    title: "AI/ML Developer",
    company: "Learning & Projects",
    desc: "Deep learning models for computer vision and NLP. Completed multiple AI certification courses and personal projects.",
    tech: ["Python", "PyTorch", "TensorFlow", "OpenCV"]
  },
  {
    year: "2021 – 2022",
    title: "Web Developer",
    company: "Freelance",
    desc: "Front-end and full-stack web projects for clients. Focused on responsive design and modern frameworks.",
    tech: ["HTML", "CSS", "JavaScript", "React", "Node.js"]
  },
  {
    year: "2019 – 2021",
    title: "Student Developer",
    company: "University Projects",
    desc: "Built academic projects and learned programming fundamentals, algorithms, and data structures.",
    tech: ["C++", "Java", "Python", "SQL"]
  }
];

export function Experience() {
  return (
    <section id="experience" className="py-24 bg-muted/30">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="text-center mb-16">
          <h2 className="text-sm font-bold text-primary uppercase tracking-widest mb-2">My Journey</h2>
          <h3 className="text-3xl md:text-4xl font-bold">Professional <span className="gradient-text">Experience</span></h3>
        </div>

        <div className="max-w-5xl mx-auto relative">
          {/* Vertical Line */}
          <div className="absolute left-[30px] md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-secondary to-accent md:-translate-x-1/2 opacity-30" />

          {EXPERIENCES.map((exp, idx) => {
            const isEven = idx % 2 === 0;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: isEven ? -50 : 50, y: 20 }}
                whileInView={{ opacity: 1, x: 0, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6 }}
                className={`relative flex flex-col md:flex-row items-start md:items-center justify-between mb-12 md:mb-16 ${
                  isEven ? "md:flex-row-reverse" : ""
                }`}
              >
                {/* Glowing Dot */}
                <div className="absolute left-[30px] md:left-1/2 w-4 h-4 rounded-full bg-primary -translate-x-1/2 mt-6 md:mt-0 z-10 shadow-[0_0_15px_hsl(187_100%_42%)] border-2 border-background" />

                <div className="hidden md:block w-5/12" />

                <div className={`w-full md:w-5/12 pl-20 md:pl-0 ${isEven ? "md:pr-12 text-left md:text-right" : "md:pl-12 text-left"}`}>
                  <div className="glass p-8 rounded-2xl border border-border/50 hover:border-primary/50 transition-colors relative overflow-hidden group">
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-secondary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                    
                    <span className="inline-block px-3 py-1 bg-muted rounded-full text-xs font-bold text-primary mb-4 border border-primary/20">
                      {exp.year}
                    </span>
                    
                    <h4 className="text-xl font-bold text-foreground mb-1">{exp.title}</h4>
                    <span className="text-sm font-bold text-muted-foreground block mb-4 uppercase tracking-wider">{exp.company}</span>
                    
                    <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                      {exp.desc}
                    </p>
                    
                    <div className={`flex flex-wrap gap-2 ${isEven ? "md:justify-end" : "justify-start"}`}>
                      {exp.tech.map((t, i) => (
                        <span key={i} className="px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider rounded bg-background/50 text-foreground border border-border">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
