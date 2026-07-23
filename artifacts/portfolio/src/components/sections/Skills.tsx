import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  SiPython, SiJavascript, SiTypescript, SiHtml5, SiReact, SiNextdotjs, SiTailwindcss,
  SiNodedotjs, SiExpress, SiPytorch, SiTensorflow, SiGoogle, SiOpenai, SiDotnet,
  SiVite, SiGit, SiGithub, SiDocker, SiPostman, SiReplit, SiFigma,
  SiAndroid, SiFlutter, SiMysql
} from "react-icons/si";
import { Code2, Cpu, Palette, Terminal } from "lucide-react";

const CATEGORIES = ["Frontend", "Backend", "AI & ML", "Programming", "Tools", "Mobile", "UI/UX"];

const SKILLS_DATA: Record<string, {name: string, level: number, icon: any, label: string}[]> = {
  "Frontend": [
    { name: "HTML", level: 95, icon: SiHtml5, label: "Expert" },
    { name: "CSS", level: 90, icon: Palette, label: "Expert" },
    { name: "JavaScript", level: 88, icon: SiJavascript, label: "Advanced" },
    { name: "TypeScript", level: 82, icon: SiTypescript, label: "Advanced" },
    { name: "React", level: 90, icon: SiReact, label: "Expert" },
    { name: "Next.js", level: 85, icon: SiNextdotjs, label: "Advanced" },
    { name: "Tailwind CSS", level: 90, icon: SiTailwindcss, label: "Expert" },
  ],
  "Backend": [
    { name: "Node.js", level: 80, icon: SiNodedotjs, label: "Advanced" },
    { name: "Express", level: 78, icon: SiExpress, label: "Intermediate" },
    { name: "REST API", level: 85, icon: SiNodedotjs, label: "Advanced" },
    { name: "Python", level: 92, icon: SiPython, label: "Expert" },
  ],
  "AI & ML": [
    { name: "Google Gemini API", level: 88, icon: SiGoogle, label: "Advanced" },
    { name: "OpenAI API", level: 85, icon: SiOpenai, label: "Advanced" },
    { name: "Prompt Engineering", level: 92, icon: SiPython, label: "Expert" },
    { name: "AI Agents", level: 80, icon: SiPython, label: "Advanced" },
    { name: "LLM Integration", level: 85, icon: SiPython, label: "Advanced" },
    { name: "RAG", level: 78, icon: SiPython, label: "Intermediate" },
    { name: "PyTorch", level: 75, icon: SiPytorch, label: "Intermediate" },
    { name: "TensorFlow", level: 78, icon: SiTensorflow, label: "Intermediate" },
  ],
  "Programming": [
    { name: "Python", level: 92, icon: SiPython, label: "Expert" },
    { name: "C#", level: 88, icon: SiDotnet, label: "Advanced" },
    { name: "JavaScript", level: 88, icon: SiJavascript, label: "Advanced" },
    { name: "Java", level: 70, icon: SiJavascript, label: "Intermediate" }, // using generic icon for Java
    { name: "C++", level: 65, icon: Cpu, label: "Intermediate" },
    { name: "SQL", level: 85, icon: SiMysql, label: "Advanced" },
  ],
  "Tools": [
    { name: "VS Code", level: 95, icon: Terminal, label: "Expert" },
    { name: "Git", level: 90, icon: SiGit, label: "Expert" },
    { name: "GitHub", level: 90, icon: SiGithub, label: "Expert" },
    { name: "Docker", level: 75, icon: SiDocker, label: "Intermediate" },
    { name: "Postman", level: 88, icon: SiPostman, label: "Advanced" },
    { name: "Replit", level: 85, icon: SiReplit, label: "Advanced" },
  ],
  "Mobile": [
    { name: "Android Dev", level: 70, icon: SiAndroid, label: "Intermediate" },
    { name: "React Native", level: 60, icon: SiReact, label: "Intermediate" },
    { name: "Flutter", level: 55, icon: SiFlutter, label: "Beginner" },
  ],
  "UI/UX": [
    { name: "Figma", level: 80, icon: SiFigma, label: "Advanced" },
    { name: "Wireframing", level: 78, icon: SiFigma, label: "Intermediate" },
    { name: "Prototyping", level: 75, icon: SiFigma, label: "Intermediate" },
  ],
};

export function Skills() {
  const [activeTab, setActiveTab] = useState("Frontend");

  return (
    <section id="skills" className="py-24">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="text-center mb-12">
          <h2 className="text-sm font-bold text-primary uppercase tracking-widest mb-2">My Arsenal</h2>
          <h3 className="text-3xl md:text-4xl font-bold">Technical <span className="gradient-text">Skills</span></h3>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveTab(cat)}
              className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${
                activeTab === cat 
                  ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20 scale-105" 
                  : "bg-muted text-muted-foreground hover:bg-muted/80"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Skill Grid */}
        <div className="min-h-[400px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {SKILLS_DATA[activeTab].map((skill, idx) => {
                const Icon = skill.icon;
                return (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: idx * 0.05 }}
                    className="glass p-6 rounded-2xl group hover:border-primary/50 transition-colors"
                  >
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                          <Icon size={20} />
                        </div>
                        <h4 className="font-bold text-foreground">{skill.name}</h4>
                      </div>
                      <span className="text-xs font-bold px-2 py-1 rounded bg-muted text-muted-foreground">
                        {skill.label}
                      </span>
                    </div>
                    
                    <div className="h-2 w-full bg-muted rounded-full overflow-hidden">
                      <motion.div 
                        className="h-full bg-gradient-to-r from-primary to-secondary relative"
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.2 + idx * 0.1, ease: "easeOut" }}
                      >
                        <div className="absolute inset-0 bg-white/20 w-full animate-pulse" />
                      </motion.div>
                    </div>
                    <div className="flex justify-end mt-1">
                      <span className="text-[10px] font-bold text-muted-foreground">{skill.level}%</span>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
