import { motion } from "framer-motion";
import { Mail, MapPin, Phone, CheckCircle2 } from "lucide-react";
import { SiGithub } from "react-icons/si";
import { FaLinkedin, FaTwitter, FaWhatsapp } from "react-icons/fa";
import { useState } from "react";

export function Contact() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success">(
    "idle",
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    setTimeout(() => setStatus("success"), 1500);
  };

  return (
    <section id="contact" className="py-24">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="text-center mb-16">
          <h2 className="text-sm font-bold text-primary uppercase tracking-widest mb-2">
            Get In Touch
          </h2>
          <h3 className="text-3xl md:text-4xl font-bold">
            Let's <span className="gradient-text">Work Together</span>
          </h3>
        </div>

        <div className="flex flex-col lg:flex-row gap-12 lg:gap-20">
          {/* LEFT: Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex-[0.4] flex flex-col"
          >
            <div className="mb-8">
              <h4 className="text-2xl font-bold mb-4 text-foreground">
                Ready to start your next project?
              </h4>
              <p className="text-muted-foreground leading-relaxed">
                Whether you have a brilliant idea, need AI integration, or want
                to build a full-scale web application, I'm here to help turn
                your vision into reality.
              </p>
            </div>

            <div className="space-y-4 mb-10">
              <div className="glass p-5 rounded-2xl flex items-center gap-4 hover:border-primary/50 transition-colors">
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary">
                  <Mail size={20} />
                </div>
                <div>
                  <span className="block text-xs font-bold text-muted-foreground uppercase tracking-wider">
                    Email
                  </span>
                  <a
                    href="mailto:tahir@mtdev.com"
                    className="text-foreground font-bold hover:text-primary transition-colors text-lg"
                  >
                    mt2202662@gmail.com
                  </a>
                </div>
              </div>

              <div className="glass p-5 rounded-2xl flex items-center gap-4 hover:border-secondary/50 transition-colors">
                <div className="w-12 h-12 bg-secondary/10 rounded-xl flex items-center justify-center text-secondary">
                  <MapPin size={20} />
                </div>
                <div>
                  <span className="block text-xs font-bold text-muted-foreground uppercase tracking-wider">
                    Location
                  </span>
                  <span className="text-foreground font-bold text-lg">
                    Pakistan
                  </span>
                </div>
              </div>

              <div className="glass p-5 rounded-2xl flex items-center gap-4 hover:border-green-500/50 transition-colors">
                <div className="w-12 h-12 bg-green-500/10 rounded-xl flex items-center justify-center text-green-500">
                  <Phone size={20} />
                </div>
                <div>
                  <span className="block text-xs font-bold text-muted-foreground uppercase tracking-wider">
                    WhatsApp
                  </span>
                  <span className="text-foreground font-bold text-lg">
                    Available
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-auto">
              <span className="block text-xs font-bold text-muted-foreground uppercase tracking-wider mb-4">
                Connect on Social
              </span>
              <div className="flex gap-4">
                {[
                  {
                    icon: SiGithub,
                    href: "https://github.com/mt-Tahir?tab=repositories",
                    color: "hover:bg-foreground hover:text-background",
                  },
                  {
                    icon: FaLinkedin,
                    href: "www.linkedin.com/in/m-tahir-32303b402",
                    color:
                      "hover:bg-[#0A66C2] hover:text-white hover:border-[#0A66C2]",
                  },

                  {
                    icon: FaWhatsapp,
                    href: "#",
                    color:
                      "hover:bg-[#25D366] hover:text-white hover:border-[#25D366]",
                  },
                ].map((social, i) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={i}
                      href={social.href}
                      className={`w-12 h-12 rounded-full glass flex items-center justify-center transition-all duration-300 ${social.color}`}
                    >
                      <Icon size={20} />
                    </a>
                  );
                })}
              </div>
            </div>
          </motion.div>

          {/* RIGHT: Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex-[0.6] relative"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-secondary/10 rounded-3xl blur-2xl -z-10" />
            <div className="glass p-8 md:p-10 rounded-3xl border border-border/50 shadow-2xl relative bg-background/50 backdrop-blur-xl">
              {status === "success" ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="h-full min-h-[400px] flex flex-col items-center justify-center text-center"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", damping: 12 }}
                    className="w-20 h-20 bg-green-500/20 text-green-500 rounded-full flex items-center justify-center mb-6"
                  >
                    <CheckCircle2 size={40} />
                  </motion.div>
                  <h4 className="text-3xl font-extrabold mb-3 text-foreground">
                    Message Sent!
                  </h4>
                  <p className="text-muted-foreground mb-8 max-w-sm mx-auto text-lg">
                    Thank you for reaching out. I'll review your message and get
                    back to you within 24 hours.
                  </p>
                  <button
                    onClick={() => setStatus("idle")}
                    className="px-8 py-3 rounded-full font-bold bg-muted hover:bg-foreground hover:text-background transition-colors"
                  >
                    Send another message
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-muted-foreground uppercase tracking-wider pl-1">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        required
                        className="w-full glass bg-background/50 border border-border rounded-xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all font-medium text-foreground placeholder:text-muted-foreground/50"
                        placeholder="John Doe"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-muted-foreground uppercase tracking-wider pl-1">
                        Your Email *
                      </label>
                      <input
                        type="email"
                        required
                        className="w-full glass bg-background/50 border border-border rounded-xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all font-medium text-foreground placeholder:text-muted-foreground/50"
                        placeholder="john@example.com"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-bold text-muted-foreground uppercase tracking-wider pl-1">
                      Subject *
                    </label>
                    <select
                      required
                      className="w-full glass bg-background/50 border border-border rounded-xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all font-medium text-foreground appearance-none"
                    >
                      <option value="">Select a subject...</option>
                      <option value="General Inquiry">General Inquiry</option>
                      <option value="Project Request">Project Request</option>
                      <option value="Collaboration">Collaboration</option>
                      <option value="Job Opportunity">Job Opportunity</option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-bold text-muted-foreground uppercase tracking-wider pl-1">
                      Message *
                    </label>
                    <textarea
                      required
                      rows={5}
                      className="w-full glass bg-background/50 border border-border rounded-xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all resize-none font-medium text-foreground placeholder:text-muted-foreground/50"
                      placeholder="Tell me about your project, timeline, and goals..."
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={status === "submitting"}
                    className="w-full py-4 rounded-xl font-bold text-white flex items-center justify-center gap-2 transition-all disabled:opacity-70 bg-gradient-to-r from-primary to-secondary hover:shadow-lg hover:shadow-primary/25 hover:-translate-y-0.5"
                  >
                    {status === "submitting" ? (
                      <div className="w-6 h-6 border-3 border-white/30 border-t-white rounded-full animate-spin" />
                    ) : (
                      "Send Message"
                    )}
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
