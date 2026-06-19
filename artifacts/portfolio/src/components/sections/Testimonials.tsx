import { motion } from "framer-motion";
import { Quote } from "lucide-react";

const testimonials = [
  {
    name: "Sarah Jenkins",
    role: "CTO, TechFlow",
    quote: "MT Dev completely transformed our operations with a custom AI chatbot. The level of precision and code quality is unmatched.",
    initials: "SJ"
  },
  {
    name: "Michael Chang",
    role: "Founder, DataSync",
    quote: "The inventory management system built in C# has saved us countless hours. Extremely professional and delivered ahead of schedule.",
    initials: "MC"
  },
  {
    name: "Elena Rodriguez",
    role: "Product Manager",
    quote: "Working with MT Dev was a breeze. They bridged the gap between our complex ML requirements and a beautiful, user-friendly web interface.",
    initials: "ER"
  }
];

export function Testimonials() {
  return (
    <section id="testimonials" className="py-24">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="text-center mb-16">
          <h2 className="text-sm font-bold text-primary uppercase tracking-widest mb-2">Feedback</h2>
          <h3 className="text-3xl md:text-4xl font-bold">Client <span className="gradient-text">Testimonials</span></h3>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((test, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="glass p-8 rounded-2xl relative"
            >
              <Quote size={40} className="absolute top-6 right-6 text-primary/10" />
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-accent to-secondary flex items-center justify-center text-white font-bold">
                  {test.initials}
                </div>
                <div>
                  <h4 className="font-bold text-foreground">{test.name}</h4>
                  <span className="text-sm text-muted-foreground">{test.role}</span>
                </div>
              </div>
              <p className="text-muted-foreground italic leading-relaxed">
                "{test.quote}"
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
