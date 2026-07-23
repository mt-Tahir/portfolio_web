import { motion } from "framer-motion";
import { Award, ExternalLink } from "lucide-react";

const CERTIFICATES = [
  {
    title: "AI & Machine Learning",
    issuer: "Coursera | Google",
    year: "2023",
    color: "from-blue-500 to-cyan-400"
  },
  {
    title: "Deep Learning Specialization",
    issuer: "deeplearning.ai",
    year: "2023",
    color: "from-purple-500 to-pink-500"
  },
  {
    title: "Full Stack Web Development",
    issuer: "Udemy",
    year: "2022",
    color: "from-emerald-500 to-teal-400"
  },
  {
    title: "Python for Data Science",
    issuer: "IBM | Coursera",
    year: "2022",
    color: "from-yellow-400 to-orange-500"
  },
  {
    title: "React & Next.js Masterclass",
    issuer: "Udemy",
    year: "2023",
    color: "from-cyan-500 to-blue-500"
  },
  {
    title: "Cloud Computing Fundamentals",
    issuer: "Google Cloud",
    year: "2024",
    color: "from-red-500 to-rose-400"
  }
];

export function Certificates() {
  return (
    <section id="certificates" className="py-24 bg-muted/30">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="text-center mb-16">
          <h2 className="text-sm font-bold text-primary uppercase tracking-widest mb-2">Qualifications</h2>
          <h3 className="text-3xl md:text-4xl font-bold">Certifications & <span className="gradient-text">Achievements</span></h3>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {CERTIFICATES.map((cert, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="glass rounded-2xl relative overflow-hidden group hover:-translate-y-2 hover:shadow-2xl transition-all duration-300"
            >
              <div className={`absolute top-0 left-0 right-0 h-2 bg-gradient-to-r ${cert.color}`} />
              
              <div className="p-8">
                <div className="flex justify-between items-start mb-6">
                  <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${cert.color} flex items-center justify-center text-white shadow-lg`}>
                    <Award size={24} />
                  </div>
                  <span className="px-3 py-1 bg-background rounded-full text-xs font-bold text-foreground border border-border">
                    {cert.year}
                  </span>
                </div>
                
                <h4 className="text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">{cert.title}</h4>
                <p className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-8">{cert.issuer}</p>
                
                <a 
                  href="#"
                  className="inline-flex items-center gap-2 text-sm font-bold text-primary hover:text-secondary transition-colors"
                >
                  View Certificate <ExternalLink size={16} />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
