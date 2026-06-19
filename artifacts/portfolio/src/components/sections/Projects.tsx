import { motion } from "framer-motion";
import { Github, ExternalLink } from "lucide-react";

const projects = [
  {
    title: "AI Chatbot",
    description: "An intelligent conversational AI assistant with advanced NLP capabilities and context retention.",
    tech: ["Python", "TensorFlow", "NLP", "Flask"],
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800",
  },
  {
    title: "AI Image Generator",
    description: "Generate stunning high-resolution images from text descriptions using deep learning models.",
    tech: ["Python", "PyTorch", "Stable Diffusion", "React"],
    image: "https://images.unsplash.com/photo-1686191128892-3b37013f7336?auto=format&fit=crop&q=80&w=800",
  },
  {
    title: "Task Management System",
    description: "A full-featured enterprise task manager with AI-based task prioritization and analytics.",
    tech: ["C#", ".NET", "WPF", "SQL"],
    image: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?auto=format&fit=crop&q=80&w=800",
  },
  {
    title: "Inventory Management Software",
    description: "Enterprise inventory system featuring real-time analytics, barcode scanning, and supply forecasting.",
    tech: ["C#", "WinForms", "SQL", "REST API"],
    image: "https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&q=80&w=800",
  },
  {
    title: "Portfolio Website",
    description: "Modern responsive portfolio with glassmorphism UI, smooth scroll, and dark mode support.",
    tech: ["React", "Tailwind", "Framer Motion"],
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800",
  },
  {
    title: "Deep Learning Model",
    description: "Custom computer vision model for real-time image classification and object detection.",
    tech: ["Python", "PyTorch", "OpenCV", "CUDA"],
    image: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?auto=format&fit=crop&q=80&w=800",
  }
];

export function Projects() {
  return (
    <section id="projects" className="py-24 bg-muted/30">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="text-center mb-16">
          <h2 className="text-sm font-bold text-primary uppercase tracking-widest mb-2">My Work</h2>
          <h3 className="text-3xl md:text-4xl font-bold">Featured <span className="gradient-text">Projects</span></h3>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="group glass rounded-2xl overflow-hidden flex flex-col gradient-border hover:-translate-y-2 transition-transform duration-300"
            >
              <div className="relative h-48 overflow-hidden">
                <div className="absolute inset-0 bg-primary/20 group-hover:opacity-0 transition-opacity z-10" />
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 grayscale group-hover:grayscale-0"
                />
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <h4 className="text-xl font-bold mb-3">{project.title}</h4>
                <p className="text-muted-foreground text-sm mb-6 flex-1">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((t, i) => (
                    <span key={i} className="px-3 py-1 bg-secondary/10 text-secondary text-xs rounded-full font-medium">
                      {t}
                    </span>
                  ))}
                </div>
                <div className="flex gap-4 mt-auto">
                  <button className="flex-1 flex items-center justify-center gap-2 py-2 bg-background border border-border rounded-lg text-sm font-medium hover:bg-muted transition-colors">
                    <Github size={16} /> GitHub
                  </button>
                  <button className="flex-1 flex items-center justify-center gap-2 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors">
                    <ExternalLink size={16} /> Live Demo
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
