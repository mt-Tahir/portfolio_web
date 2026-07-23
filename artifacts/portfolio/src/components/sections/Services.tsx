import { motion } from "framer-motion";
import { Bot, MessageSquare, Globe, LayoutTemplate, Cloud, BarChart, Plug, Smartphone, Palette, Video, PenTool, Zap } from "lucide-react";

const SERVICES = [
  { title: "AI Solutions", desc: "Custom AI integration for business workflows and processes.", icon: Bot, color: "text-blue-400", bg: "bg-blue-400/10" },
  { title: "AI Chatbots", desc: "Intelligent chatbots with memory, context, and custom data.", icon: MessageSquare, color: "text-purple-400", bg: "bg-purple-400/10" },
  { title: "Full Stack Web Dev", desc: "End-to-end web applications with React and Node.", icon: Globe, color: "text-cyan-400", bg: "bg-cyan-400/10" },
  { title: "Business Websites", desc: "Professional company websites and fast landing pages.", icon: LayoutTemplate, color: "text-emerald-400", bg: "bg-emerald-400/10" },
  { title: "SaaS Development", desc: "Subscription-based web platforms with robust backends.", icon: Cloud, color: "text-indigo-400", bg: "bg-indigo-400/10" },
  { title: "Dashboard Dev", desc: "Data visualization and complex admin panels.", icon: BarChart, color: "text-rose-400", bg: "bg-rose-400/10" },
  { title: "API Development", desc: "Secure RESTful and GraphQL APIs for your apps.", icon: Plug, color: "text-amber-400", bg: "bg-amber-400/10" },
  { title: "Mobile Apps", desc: "Android and cross-platform applications.", icon: Smartphone, color: "text-teal-400", bg: "bg-teal-400/10" },
  { title: "UI/UX Design", desc: "Figma wireframes, prototypes, and user experiences.", icon: Palette, color: "text-pink-400", bg: "bg-pink-400/10" },
  { title: "Video Editing", desc: "Professional video production and post-editing.", icon: Video, color: "text-red-400", bg: "bg-red-400/10" },
  { title: "Graphic Design", desc: "Brand identity, logos, and digital visual assets.", icon: PenTool, color: "text-orange-400", bg: "bg-orange-400/10" },
  { title: "Optimization", desc: "Performance tuning, SEO, and Core Web Vitals.", icon: Zap, color: "text-yellow-400", bg: "bg-yellow-400/10" },
];

export function Services() {
  return (
    <section id="services" className="py-24">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="text-center mb-16">
          <h2 className="text-sm font-bold text-primary uppercase tracking-widest mb-2">What I Do</h2>
          <h3 className="text-3xl md:text-4xl font-bold">My <span className="gradient-text">Services</span></h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {SERVICES.map((svc, idx) => {
            const Icon = svc.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: (idx % 4) * 0.1 }}
                className="glass p-6 rounded-2xl hover:-translate-y-1 hover:shadow-xl transition-all duration-300 group border border-border/50 relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className={`w-14 h-14 rounded-xl ${svc.bg} flex items-center justify-center ${svc.color} mb-5 group-hover:scale-110 transition-transform`}>
                  <Icon size={24} />
                </div>
                <h4 className="text-lg font-bold mb-2 text-foreground relative z-10">{svc.title}</h4>
                <p className="text-sm text-muted-foreground leading-relaxed relative z-10">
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
