import { motion } from "framer-motion";
import { Briefcase, Code, Brain, Terminal, Rocket } from "lucide-react";

const experiences = [
  {
    year: "Present",
    title: "AI Engineer & Founder",
    company: "MT Dev",
    desc: "Building end-to-end AI pipelines, intelligent automation tools, and custom software for clients globally.",
    icon: Brain,
  },
  {
    year: "2023 - 2024",
    title: "Freelance Software Developer",
    company: "Self-Employed",
    desc: "Developed client solutions ranging from backend APIs to complete inventory management systems.",
    icon: Rocket,
  },
  {
    year: "2021 - 2023",
    title: "Web Developer",
    company: "Tech Agency",
    desc: "Built scalable frontend interfaces and RESTful APIs using React, Node.js, and modern web frameworks.",
    icon: Code,
  },
  {
    year: "2019 - 2021",
    title: "Desktop App Developer",
    company: "Enterprise Solutions",
    desc: "Maintained and modernized legacy .NET/WPF applications for large-scale enterprise use.",
    icon: Briefcase,
  },
  {
    year: "2018",
    title: "Started Programming",
    company: "Self-Taught",
    desc: "Began the journey with Python and C#, falling in love with logic and problem solving.",
    icon: Terminal,
  },
];

export function Experience() {
  return (
    <section id="experience" className="py-24">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="text-center mb-16">
          <h2 className="text-sm font-bold text-primary uppercase tracking-widest mb-2">My Journey</h2>
          <h3 className="text-3xl md:text-4xl font-bold">Professional <span className="gradient-text">Experience</span></h3>
        </div>

        <div className="max-w-4xl mx-auto relative">
          {/* Vertical Line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-border -translate-x-1/2" />

          {experiences.map((exp, idx) => {
            const Icon = exp.icon;
            const isEven = idx % 2 === 0;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className={`relative flex items-center justify-between mb-12 md:mb-8 ${
                  isEven ? "md:flex-row-reverse" : ""
                }`}
              >
                {/* Timeline Node */}
                <div className="absolute left-8 md:left-1/2 w-12 h-12 rounded-full bg-card border-4 border-background shadow-xl flex items-center justify-center -translate-x-1/2 z-10 text-primary">
                  <Icon size={20} />
                </div>

                {/* Desktop Empty Space for alternating layout */}
                <div className="hidden md:block w-5/12" />

                {/* Content Card */}
                <div className="w-full md:w-5/12 pl-20 md:pl-0">
                  <div className="glass p-6 rounded-2xl hover:border-primary/50 transition-colors">
                    <span className="text-sm font-bold text-secondary mb-2 block">{exp.year}</span>
                    <h4 className="text-xl font-bold text-foreground mb-1">{exp.title}</h4>
                    <span className="text-sm font-medium text-muted-foreground block mb-4">{exp.company}</span>
                    <p className="text-muted-foreground text-sm leading-relaxed">{exp.desc}</p>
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
