import { motion } from "framer-motion";
import { Bot, Globe, Monitor, Plug, Cpu, Network } from "lucide-react";

const services = [
  {
    title: "AI Application Development",
    desc: "Custom intelligent systems including chatbots, predictive models, and LLM integrations.",
    icon: Bot,
  },
  {
    title: "Web Development",
    desc: "Scalable, secure, and modern full-stack web applications using React and Node.js.",
    icon: Globe,
  },
  {
    title: "Desktop Application Development",
    desc: "High-performance enterprise software built with C#, .NET, WPF, and WinForms.",
    icon: Monitor,
  },
  {
    title: "API Integration",
    desc: "Seamlessly connecting third-party services and building robust RESTful architectures.",
    icon: Plug,
  },
  {
    title: "Automation Solutions",
    desc: "Streamlining workflows and eliminating manual tasks through intelligent scripting.",
    icon: Network,
  },
  {
    title: "Machine Learning Solutions",
    desc: "Training and deploying models for computer vision, NLP, and data analytics.",
    icon: Cpu,
  },
];

export function Services() {
  return (
    <section id="services" className="py-24 bg-muted/30">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="text-center mb-16">
          <h2 className="text-sm font-bold text-primary uppercase tracking-widest mb-2">What I Do</h2>
          <h3 className="text-3xl md:text-4xl font-bold">My <span className="gradient-text">Services</span></h3>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((svc, idx) => {
            const Icon = svc.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="glass p-8 rounded-2xl hover:-translate-y-2 transition-transform duration-300 group"
              >
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-6 group-hover:scale-110 group-hover:bg-primary group-hover:text-primary-foreground transition-all">
                  <Icon size={28} />
                </div>
                <h4 className="text-xl font-bold mb-3">{svc.title}</h4>
                <p className="text-muted-foreground leading-relaxed">
                  {svc.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
