/**
 * ╔══════════════════════════════════════════════════════════════════╗
 * ║  MT Dev — Projects Data File                                     ║
 * ║                                                                  ║
 * ║  HOW TO ADD A NEW PROJECT:                                       ║
 * ║  1. Copy one of the project objects below.                       ║
 * ║  2. Paste it at the END of the array (before the closing "]").   ║
 * ║  3. Fill in your details.                                        ║
 * ║  4. Save the file — the website updates automatically.           ║
 * ║                                                                  ║
 * ║  CATEGORIES (use exactly one):                                   ║
 * ║    "AI / ML" | "Web" | "Desktop" | "Tools" | "SaaS"             ║
 * ║                                                                  ║
 * ║  STATUS (use exactly one):                                       ║
 * ║    "Completed" | "In Progress" | "Maintenance"                   ║
 * ║                                                                  ║
 * ║  IMAGE: Use a URL (Unsplash, etc.) or drop a file in            ║
 * ║    artifacts/portfolio/public/ and use "/filename.png"           ║
 * ║                                                                  ║
 * ║  featured: true  → shows as the large featured card (All tab).   ║
 * ║             Only set ONE project as featured at a time.          ║
 * ╚══════════════════════════════════════════════════════════════════╝
 */

export type ProjectStatus = "Completed" | "In Progress" | "Maintenance";

export interface Project {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  tech: string[];
  features: string[];
  category: string;
  image: string;
  github: string;
  liveDemo: string;
  year: number;
  status: ProjectStatus;
  featured?: boolean;
}

// ─────────────────────────────────────────────────────────────────────────────
// ADD / EDIT YOUR PROJECTS HERE
// ─────────────────────────────────────────────────────────────────────────────
export const projects: Project[] = [

  // ── PROJECT 1 ──────────────────────────────────────────────────────────────
  {
    id: 1,
    title: "AI Website Builder SaaS",
    subtitle: "Generate full websites from a single prompt",
    description:
      "An AI-powered website builder that generates complete responsive websites from user prompts using Google Gemini AI. Preview the result live and download the full source as a ZIP instantly.",
    tech: ["Next.js 15", "React", "TypeScript", "Tailwind CSS", "Gemini API", "JSZip"],
    features: [
      "AI website generation from prompts",
      "Live preview",
      "Download full source as ZIP",
      "Fully responsive design",
      "Dark mode support",
    ],
    category: "AI / ML",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=900",
    github: "#",        // ← Replace with your GitHub repo link
    liveDemo: "#",      // ← Replace with your live demo link
    year: 2024,
    status: "Completed",
    featured: true,     // ← This is the large featured card on the "All" tab
  },

  // ── PROJECT 2 ──────────────────────────────────────────────────────────────
  {
    id: 2,
    title: "AI Chatbot Assistant",
    subtitle: "Conversational AI with memory",
    description:
      "An intelligent conversational AI assistant with advanced NLP capabilities, long-term context retention, multi-turn dialogue, and sentiment analysis. Deployed via REST API with a React frontend.",
    tech: ["Python", "TensorFlow", "NLP", "Flask", "React"],
    features: [
      "Multi-turn conversation memory",
      "Sentiment analysis",
      "REST API backend",
      "React chat UI",
      "Context retention across sessions",
    ],
    category: "AI / ML",
    image: "https://images.unsplash.com/photo-1531746790731-6c087fecd65a?auto=format&fit=crop&q=80&w=900",
    github: "#",
    liveDemo: "#",
    year: 2023,
    status: "Completed",
  },

  // ── PROJECT 3 ──────────────────────────────────────────────────────────────
  {
    id: 3,
    title: "AI Image Generator",
    subtitle: "Text-to-image with Stable Diffusion",
    description:
      "Generate stunning high-resolution images from text prompts using fine-tuned Stable Diffusion models. Includes style presets, inpainting, and batch generation.",
    tech: ["Python", "PyTorch", "Stable Diffusion", "React", "FastAPI"],
    features: [
      "Text-to-image generation",
      "Style presets",
      "Inpainting & outpainting",
      "Batch generation",
      "High-resolution output",
    ],
    category: "AI / ML",
    image: "https://images.unsplash.com/photo-1686191128892-3b37013f7336?auto=format&fit=crop&q=80&w=900",
    github: "#",
    liveDemo: "#",
    year: 2023,
    status: "Completed",
  },

  // ── PROJECT 4 ──────────────────────────────────────────────────────────────
  {
    id: 4,
    title: "Task Management System",
    subtitle: "Enterprise task manager with AI",
    description:
      "Full-featured enterprise task manager with AI-based prioritization, team collaboration, Kanban boards, deadline tracking, and rich analytics dashboards.",
    tech: ["C#", ".NET", "WPF", "SQL Server", "ML.NET"],
    features: [
      "AI task prioritization",
      "Kanban board view",
      "Team collaboration",
      "Deadline tracking",
      "Analytics dashboard",
    ],
    category: "Desktop",
    image: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?auto=format&fit=crop&q=80&w=900",
    github: "#",
    liveDemo: "#",
    year: 2023,
    status: "Completed",
  },

  // ── PROJECT 5 ──────────────────────────────────────────────────────────────
  {
    id: 5,
    title: "Inventory Management",
    subtitle: "Real-time stock & forecasting",
    description:
      "Enterprise inventory system featuring real-time analytics, barcode scanning, supplier management, demand forecasting with ML, and automated reorder alerts.",
    tech: ["C#", "WinForms", "SQL", "REST API", "Crystal Reports"],
    features: [
      "Real-time stock tracking",
      "Barcode scanning",
      "ML demand forecasting",
      "Supplier management",
      "Automated reorder alerts",
    ],
    category: "Desktop",
    image: "https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&q=80&w=900",
    github: "#",
    liveDemo: "#",
    year: 2022,
    status: "Maintenance",
  },

  // ── PROJECT 6 ──────────────────────────────────────────────────────────────
  {
    id: 6,
    title: "Portfolio Website",
    subtitle: "Premium glassmorphism UI",
    description:
      "Modern responsive portfolio with glassmorphism cards, particle effects, Framer Motion animations, dark/light mode, and perfect Lighthouse scores.",
    tech: ["React", "TypeScript", "Tailwind", "Framer Motion", "Vite"],
    features: [
      "Glassmorphism design system",
      "Particle canvas background",
      "Framer Motion animations",
      "Dark / light mode",
      "100 Lighthouse score",
    ],
    category: "Web",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=900",
    github: "#",
    liveDemo: "#",
    year: 2024,
    status: "In Progress",
  },

  // ── PROJECT 7 ──────────────────────────────────────────────────────────────
  {
    id: 7,
    title: "Deep Learning Vision",
    subtitle: "Real-time object detection",
    description:
      "Custom computer vision model for real-time image classification and multi-class object detection, trained on 50K+ images, achieving 94% accuracy on benchmark.",
    tech: ["Python", "PyTorch", "OpenCV", "CUDA", "ONNX"],
    features: [
      "Real-time object detection",
      "Multi-class classification",
      "94% benchmark accuracy",
      "ONNX model export",
      "CUDA GPU acceleration",
    ],
    category: "AI / ML",
    image: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?auto=format&fit=crop&q=80&w=900",
    github: "#",
    liveDemo: "#",
    year: 2023,
    status: "Completed",
  },

];
// ─────────────────────────────────────────────────────────────────────────────
// END OF PROJECTS — paste new project objects above this line
// ─────────────────────────────────────────────────────────────────────────────

/** Auto-assigns a color palette based on project index. No manual color needed. */
export const COLOR_PALETTE = [
  { color: "from-cyan-500 to-blue-600",    glow: "hsl(187 100% 42% / 0.25)" },
  { color: "from-violet-500 to-purple-600",glow: "hsl(291 64% 42% / 0.25)"  },
  { color: "from-emerald-500 to-teal-600", glow: "hsl(160 84% 39% / 0.25)"  },
  { color: "from-orange-500 to-amber-600", glow: "hsl(25 95% 53% / 0.25)"   },
  { color: "from-pink-500 to-rose-600",    glow: "hsl(330 80% 55% / 0.25)"  },
  { color: "from-blue-500 to-indigo-600",  glow: "hsl(221 83% 53% / 0.25)"  },
  { color: "from-green-500 to-emerald-600",glow: "hsl(142 76% 36% / 0.25)"  },
  { color: "from-red-500 to-rose-600",     glow: "hsl(0 84% 60% / 0.25)"    },
] as const;

/** Derives all unique categories from the projects array automatically. */
export const CATEGORIES = [
  "All",
  ...Array.from(new Set(projects.map(p => p.category))),
];
