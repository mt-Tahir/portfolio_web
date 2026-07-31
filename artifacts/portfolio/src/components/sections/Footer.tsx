import { SiGithub } from "react-icons/si";
import { FaLinkedin, FaTwitter, FaWhatsapp } from "react-icons/fa";
import { ArrowRight } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-background pt-16 pb-8 relative overflow-hidden">
      {/* Top gradient border */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary to-secondary opacity-50" />
      
      <div className="container mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Col 1: Brand */}
          <div className="space-y-6">
            <a href="#home" className="inline-block">
              <span className="inline-flex items-center justify-center w-10 h-10 rounded-full overflow-hidden bg-white shadow-lg shadow-primary/20 ring-2 ring-primary/50">
                <img src="/mt-dev-logo.png" alt="MT Dev Logo" className="w-full h-full object-cover" />
              </span>
            </a>
            <p className="text-muted-foreground text-sm leading-relaxed max-w-xs">
              Building premium AI-powered applications, enterprise software, and modern web experiences.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full glass flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-colors"><FaLinkedin size={16} /></a>
              <a href="#" className="w-10 h-10 rounded-full glass flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-colors"><SiGithub size={16} /></a>
              <a href="#" className="w-10 h-10 rounded-full glass flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-colors"><FaTwitter size={16} /></a>
              <a href="#" className="w-10 h-10 rounded-full glass flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-colors"><FaWhatsapp size={16} /></a>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div>
            <h4 className="font-bold text-foreground mb-6 uppercase tracking-wider text-sm">Quick Links</h4>
            <ul className="space-y-3">
              {["Home", "About", "Skills", "Projects", "Experience"].map((link) => (
                <li key={link}>
                  <a href={`#${link.toLowerCase()}`} className="text-muted-foreground hover:text-primary transition-colors text-sm font-medium">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Services */}
          <div>
            <h4 className="font-bold text-foreground mb-6 uppercase tracking-wider text-sm">Services</h4>
            <ul className="space-y-3">
              {["AI Solutions", "Web Development", "Desktop Apps", "API Development", "Mobile Apps"].map((service) => (
                <li key={service}>
                  <a href="#services" className="text-muted-foreground hover:text-primary transition-colors text-sm font-medium">
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Newsletter */}
          <div>
            <h4 className="font-bold text-foreground mb-6 uppercase tracking-wider text-sm">Newsletter</h4>
            <p className="text-muted-foreground text-sm mb-4">Subscribe to receive my latest articles and updates.</p>
            <form className="flex flex-col gap-3" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="Enter your email" 
                required
                className="w-full glass bg-background/50 border border-border rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-primary transition-all text-foreground"
              />
              <button 
                type="submit"
                className="w-full py-3 rounded-lg font-bold text-sm text-white bg-gradient-to-r from-primary to-secondary flex items-center justify-center gap-2 hover:opacity-90 transition-opacity"
              >
                Subscribe <ArrowRight size={16} />
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-muted-foreground text-sm font-medium">
            © {new Date().getFullYear()} M. Tahir / MT Dev. All rights reserved.
          </p>
          <p className="text-muted-foreground text-sm font-medium flex items-center gap-1">
            Made with <span className="text-red-500">❤️</span> and AI
          </p>
        </div>
      </div>
    </footer>
  );
}
