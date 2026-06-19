import { motion } from "framer-motion";
import { 
  SiPython, SiJavascript, SiHtml5, SiMysql,
  SiPytorch, SiTensorflow, SiReact, SiNextdotjs, SiNodedotjs, 
  SiDotnet, SiGit, SiGithub, SiDocker, SiVisualstudiocode
} from "react-icons/si";

const skillCategories = [
  {
    title: "Programming",
    skills: [
      { name: "Python", icon: SiPython, level: 95 },
      { name: "C#", icon: SiDotnet, level: 90 },
      { name: "JavaScript", icon: SiJavascript, level: 85 },
      { name: "HTML/CSS", icon: SiHtml5, level: 90 },
      { name: "SQL", icon: SiMysql, level: 85 },
    ]
  },
  {
    title: "AI & Machine Learning",
    skills: [
      { name: "PyTorch", icon: SiPytorch, level: 85 },
      { name: "TensorFlow", icon: SiTensorflow, level: 80 },
      { name: "Deep Learning", icon: SiPython, level: 85 },
      { name: "NLP", icon: SiPython, level: 90 },
      { name: "Generative AI", icon: SiPython, level: 85 },
    ]
  },
  {
    title: "Web Development",
    skills: [
      { name: "React", icon: SiReact, level: 90 },
      { name: "Next.js", icon: SiNextdotjs, level: 85 },
      { name: "Node.js", icon: SiNodedotjs, level: 80 },
      { name: "REST APIs", icon: SiNodedotjs, level: 95 },
    ]
  },
  {
    title: "Desktop & Tools",
    skills: [
      { name: ".NET / WPF", icon: SiDotnet, level: 90 },
      { name: "Git & GitHub", icon: SiGithub, level: 95 },
      { name: "Docker", icon: SiDocker, level: 75 },
    ]
  }
];

export function Skills() {
  return (
    <section id="skills" className="py-24">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="text-center mb-16">
          <h2 className="text-sm font-bold text-primary uppercase tracking-widest mb-2">My Arsenal</h2>
          <h3 className="text-3xl md:text-4xl font-bold">Technical <span className="gradient-text">Skills</span></h3>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {skillCategories.map((category, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="glass p-8 rounded-2xl"
            >
              <h4 className="text-xl font-bold mb-6 border-b border-border pb-4">{category.title}</h4>
              <div className="space-y-6">
                {category.skills.map((skill, i) => {
                  const Icon = skill.icon;
                  return (
                    <div key={i}>
                      <div className="flex justify-between items-center mb-2">
                        <div className="flex items-center gap-2">
                          <Icon className="text-primary" />
                          <span className="font-medium text-foreground">{skill.name}</span>
                        </div>
                        <span className="text-sm text-muted-foreground">{skill.level}%</span>
                      </div>
                      <div className="h-2 w-full bg-muted rounded-full overflow-hidden">
                        <motion.div 
                          className="h-full bg-gradient-to-r from-primary to-secondary"
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, delay: 0.2 }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
