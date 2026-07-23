import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Clock, Calendar, ArrowRight } from "lucide-react";

const BLOG_POSTS = [
  {
    title: "Building Your First AI Chatbot with Python and GPT-4",
    category: "AI & ML",
    readTime: "8 min",
    date: "Jan 2024",
    desc: "Step-by-step guide to creating an intelligent chatbot using OpenAI's API. Learn how to manage context, structure prompts, and deploy your bot.",
    color: "bg-blue-500/10 text-blue-400 border-blue-500/20"
  },
  {
    title: "Why Every Developer Should Learn Prompt Engineering",
    category: "AI & ML",
    readTime: "5 min",
    date: "Feb 2024",
    desc: "Prompt engineering is becoming the most valuable skill in the AI era. Discover techniques to get better, more reliable outputs from LLMs.",
    color: "bg-blue-500/10 text-blue-400 border-blue-500/20"
  },
  {
    title: "Next.js 14 vs React: When to Choose What",
    category: "Web Dev",
    readTime: "6 min",
    date: "Mar 2024",
    desc: "A practical comparison to help you make the right choice for your project. Covering SSR, CSR, routing, and performance implications.",
    color: "bg-cyan-500/10 text-cyan-400 border-cyan-500/20"
  },
  {
    title: "Automating Repetitive Tasks with Python",
    category: "Python",
    readTime: "7 min",
    date: "Apr 2024",
    desc: "Learn how to save hours every week by automating common workflows with Python. Scripts for file management, web scraping, and API integrations.",
    color: "bg-yellow-500/10 text-yellow-400 border-yellow-500/20"
  },
  {
    title: "From Freelancer to AI Engineer: My Journey",
    category: "Career",
    readTime: "4 min",
    date: "May 2024",
    desc: "How I transitioned from a self-taught web developer to building AI-powered applications. Lessons learned, resources used, and advice for beginners.",
    color: "bg-purple-500/10 text-purple-400 border-purple-500/20"
  },
  {
    title: "Building a Full Stack SaaS with Next.js and Supabase",
    category: "Tutorials",
    readTime: "10 min",
    date: "Jun 2024",
    desc: "Complete tutorial for building and deploying a production SaaS application. Covers authentication, database design, and Stripe payments.",
    color: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
  }
];

const CATEGORIES = ["All", "AI & ML", "Web Dev", "Python", "Career", "Tutorials"];

export function Blog() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredPosts = BLOG_POSTS.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(search.toLowerCase()) || post.desc.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = activeCategory === "All" || post.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <section id="blog" className="py-24 bg-muted/30">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="text-center mb-12">
          <h2 className="text-sm font-bold text-primary uppercase tracking-widest mb-2">Thoughts & Insights</h2>
          <h3 className="text-3xl md:text-4xl font-bold">Latest <span className="gradient-text">Articles</span></h3>
        </div>

        <div className="max-w-2xl mx-auto mb-12 space-y-6">
          <div className="relative group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground group-focus-within:text-primary transition-colors" />
            <input 
              type="text" 
              placeholder="Search articles..." 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-background border border-border rounded-full py-4 pl-12 pr-6 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all text-foreground"
            />
          </div>

          <div className="flex flex-wrap justify-center gap-2">
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all ${
                  activeCategory === cat 
                    ? "bg-primary text-white" 
                    : "glass hover:bg-muted text-foreground"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 min-h-[400px]">
          <AnimatePresence mode="popLayout">
            {filteredPosts.length > 0 ? (
              filteredPosts.map((post, idx) => (
                <motion.article
                  key={post.title}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  className="glass p-6 rounded-2xl flex flex-col h-full group hover:-translate-y-2 hover:shadow-2xl hover:shadow-primary/10 transition-all duration-300 border border-border/50"
                >
                  <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold border mb-4 self-start ${post.color}`}>
                    {post.category}
                  </span>
                  
                  <h4 className="text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors leading-tight">
                    {post.title}
                  </h4>
                  
                  <p className="text-muted-foreground text-sm leading-relaxed flex-grow mb-6">
                    {post.desc}
                  </p>
                  
                  <div className="flex items-center justify-between mt-auto pt-4 border-t border-border/50">
                    <div className="flex items-center gap-4 text-xs font-semibold text-muted-foreground">
                      <span className="flex items-center gap-1"><Clock size={14} /> {post.readTime}</span>
                      <span className="flex items-center gap-1"><Calendar size={14} /> {post.date}</span>
                    </div>
                    <a href="#" className="flex items-center gap-1 text-sm font-bold text-primary opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all">
                      Read <ArrowRight size={14} />
                    </a>
                  </div>
                </motion.article>
              ))
            ) : (
              <motion.div 
                initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                className="col-span-full py-20 text-center text-muted-foreground font-medium"
              >
                No articles found matching your criteria.
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
