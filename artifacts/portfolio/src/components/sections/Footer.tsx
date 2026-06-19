import { SiGithub } from "react-icons/si";
import { FaLinkedin, FaWhatsapp } from "react-icons/fa";
import { Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-border/50 bg-background py-12">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="grid md:grid-cols-3 gap-8 items-center">
          {/* Logo & Copyright */}
          <div className="text-center md:text-left">
            <a href="#home" className="inline-block mb-4">
              <img src="/mt-dev-logo.png" alt="MT Dev Logo" className="h-10 mx-auto md:mx-0 object-contain" />
            </a>
            <p className="text-muted-foreground text-sm">
              © {new Date().getFullYear()} MT Dev. All rights reserved.
            </p>
          </div>

          {/* Quick Links */}
          <div className="flex justify-center gap-6">
            {["About", "Projects", "Services", "Contact"].map((link) => (
              <a 
                key={link} 
                href={`#${link.toLowerCase()}`}
                className="text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                {link}
              </a>
            ))}
          </div>

          {/* Social Links */}
          <div className="flex justify-center md:justify-end gap-4">
            <a href="#" className="text-muted-foreground hover:text-primary transition-colors"><FaLinkedin size={20} /></a>
            <a href="#" className="text-muted-foreground hover:text-primary transition-colors"><SiGithub size={20} /></a>
            <a href="#" className="text-muted-foreground hover:text-primary transition-colors"><FaWhatsapp size={20} /></a>
            <a href="mailto:hello@mtdev.com" className="text-muted-foreground hover:text-primary transition-colors"><Mail size={20} /></a>
          </div>
        </div>
      </div>
    </footer>
  );
}
