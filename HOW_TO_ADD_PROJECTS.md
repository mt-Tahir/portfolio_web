# How to Add a Project to MT Dev Portfolio

## The only file you need to edit:
```
artifacts/portfolio/src/data/projects.ts
```

---

## Step-by-step guide

### Step 1 — Open the data file
Open the file:
```
artifacts/portfolio/src/data/projects.ts
```

### Step 2 — Scroll to the bottom of the projects array
Find this comment near the bottom:
```
// END OF PROJECTS — paste new project objects above this line
```

### Step 3 — Paste a new project block above that comment

Copy this template and fill in your details:

```ts
{
  id: 8,                              // Use the next number (check last project's id)
  title: "Your Project Name",
  subtitle: "One-line tagline here",
  description: "2 to 3 sentences describing what the project does and who it helps.",
  tech: ["React", "Python", "Tailwind"],   // Add all your technologies
  features: [
    "Feature one",
    "Feature two",
    "Feature three",
    "Feature four",
  ],
  category: "AI / ML",                // Pick ONE: AI / ML | Web | Desktop | Tools | SaaS
  image: "https://your-image-url.com/photo.jpg",  // See image options below
  github: "https://github.com/yourusername/your-repo",
  liveDemo: "https://your-project-site.com",
  year: 2025,
  status: "Completed",               // Pick ONE: Completed | In Progress | Maintenance
  featured: false,                   // Set true ONLY for the main featured project
},
```

### Step 4 — Save the file
The website updates automatically as soon as you save. No restart needed.

---

## Project Image Options

### Option A — Use a URL (easiest)
Use any public image URL. Unsplash works great:
```
https://images.unsplash.com/photo-XXXXXXXXX?auto=format&fit=crop&q=80&w=900
```
Browse free images at: https://unsplash.com

### Option B — Use your own image
1. Put your image file in: `artifacts/portfolio/public/`  
   (example: `artifacts/portfolio/public/my-project.png`)
2. Set the image field to: `"/my-project.png"`

---

## Categories
Your project must use one of these exact categories:

| Category | Use for |
|----------|---------|
| `"AI / ML"` | AI, machine learning, LLMs, chatbots, computer vision |
| `"Web"` | Websites, web apps, React/Next.js projects |
| `"Desktop"` | Windows apps, WPF, WinForms, Electron |
| `"Tools"` | CLI tools, utilities, automation scripts |
| `"SaaS"` | SaaS platforms, subscription products |

> If you add a new category string not in the list above, a new filter tab
> will appear automatically in the Projects section.

---

## Status badges
Each project shows a colored badge:

| Status | Badge color | Meaning |
|--------|-------------|---------|
| `"Completed"` | 🟢 Green | Finished project |
| `"In Progress"` | 🟡 Amber | Currently building |
| `"Maintenance"` | 🔵 Blue | Live but actively maintained |

---

## Featured project
The **featured** project appears as the large card at the top of the "All" tab.

Rules:
- Only ONE project should have `featured: true` at a time
- The current featured project is **AI Website Builder SaaS** (id: 1)
- To change it: set `featured: false` on the current one, and `featured: true` on the new one

---

## GitHub & Live Demo links
- If a project has no live demo, set `liveDemo: "#"` — the button will still appear but won't navigate away
- If a project has no GitHub repo (private/unreleased), set `github: "#"`
- When you add real links, the buttons automatically open in a new tab

---

## Complete example — AI Website Builder SaaS

```ts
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
  github: "https://github.com/mtahir/ai-website-builder",
  liveDemo: "https://ai-builder.mtdev.com",
  year: 2024,
  status: "Completed",
  featured: true,
},
```

---

## Colors
You do NOT need to set any colors. The system automatically assigns a color
from a rotating palette (cyan, violet, emerald, orange, pink, blue, green, red)
based on the project's position. Every new project gets a color automatically.

---

## Quick checklist before saving

- [ ] `id` is a unique number (no duplicates)
- [ ] `category` matches exactly one of the allowed values
- [ ] `status` matches exactly one of the three allowed values
- [ ] Only one project has `featured: true`
- [ ] Image URL works and loads (test in browser)
- [ ] GitHub and liveDemo links start with `https://` or are `"#"`
- [ ] Comma `,` after the closing `}` of your project block

---

*To make any other change to the portfolio (colors, fonts, animations, other sections),
that's a separate conversation — the design files are in `artifacts/portfolio/src/components/sections/`.*
