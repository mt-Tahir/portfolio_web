import { motion } from "framer-motion";

export function About() {
  return (
    <section id="about" className="py-24 bg-muted/30">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex-1"
          >
            <h2 className="text-sm font-bold text-primary uppercase tracking-widest mb-2">About Me</h2>
            <h3 className="text-3xl md:text-4xl font-bold mb-6">Driven by passion for <span className="gradient-text">Problem Solving</span></h3>
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              I am a dedicated AI Engineer and Software Developer with a deep passion for building intelligent systems. I specialize in turning complex problems into elegant, automated solutions. From high-performance desktop software to cutting-edge generative AI applications, my goal is to push the boundaries of what technology can achieve.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              My journey has been a constant evolution—learning, building, and deploying real-world solutions that deliver tangible value. I thrive at the intersection of classical software engineering and modern artificial intelligence.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex-1 w-full"
          >
            <div className="relative pl-8 border-l-2 border-primary/20 space-y-8">
              {[
                { title: "Started Python", desc: "Built simple scripts and automation tools." },
                { title: "Learned Web Dev", desc: "Mastered full-stack web applications." },
                { title: "Explored AI/ML", desc: "Dived deep into neural networks and data science." },
                { title: "Built Desktop Apps", desc: "Created robust enterprise software in .NET." },
                { title: "Full AI Engineer", desc: "Architecting end-to-end AI pipelines today." },
              ].map((item, i) => (
                <div key={i} className="relative">
                  <div className="absolute w-4 h-4 bg-primary rounded-full -left-[41px] top-1 border-4 border-background" />
                  <h4 className="text-xl font-bold text-foreground">{item.title}</h4>
                  <p className="text-muted-foreground mt-1">{item.desc}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
