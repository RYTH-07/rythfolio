"""Step 3: Projects with SpotlightCard. Run from the repo root on branch restyle/badge."""
import subprocess, sys
from pathlib import Path

branch = subprocess.run(["git", "branch", "--show-current"], capture_output=True, text=True).stdout.strip()
found = list(Path("src").rglob("SpotlightCard.tsx"))
if branch != "restyle/badge" or not found:
    sys.exit("Stop: need branch restyle/badge and SpotlightCard.tsx installed (run the shadcn command first).")
target = "@/" + found[0].relative_to("src").with_suffix("").as_posix()
FILES = {}

FILES['Projects.tsx'] = r'''import { ExternalLink, Github } from "lucide-react";
import type { CSSProperties } from "react";
import SpotlightCard from "__SPOTLIGHT__";

const surface = {
  "--spotlight-card-surface": "transparent",
  "--spotlight-card-border": "color-mix(in srgb, var(--foreground) 15%, transparent)",
  "--spotlight-card-shadow": "none",
} as CSSProperties;
const link = "inline-flex items-center gap-1.5 text-sm font-medium underline underline-offset-4 hover:text-strap";

export default function Projects() {
  const projects = [
    {
      title: "MAY — Personal AI Assistant",
      description: "Personal AI assistant powered by Claude Sonnet 4.5. Features real-time web search, Google Calendar, Gmail and Tasks integration, persistent memory via Supabase + pgvector semantic search, React Native mobile app with Chat, Dashboard and Memory screens, and voice TTS responses. Deployed on Render.",
      tags: ["Claude Sonnet", "React Native", "Supabase", "pgvector", "Google APIs", "TTS", "Render"],
      github: "https://github.com/RYTH-07/MAY",
      demo: null,
    },
    {
      title: "Rythfolio",
      description: "Personal developer portfolio built with React, Vite, and Tailwind CSS v4. Features live GitHub contribution heatmap, dynamic LeetCode stats, 3D skills globe, Supabase guestbook, EmailJS contact form, an ID badge you can drag, and dark/light mode. Deployed on Vercel with auto CI/CD.",
      tags: ["React", "TypeScript", "Tailwind CSS", "Vite", "Vercel", "Supabase"],
      github: "https://github.com/RYTH-07/rythfolio",
      demo: "https://rythfolio.vercel.app/",
    },
    {
      title: "Neural Lens",
      description: "An interactive, zero-framework SPA field guide for NLP and LLM concepts. Features real-time tokenization demos, self-attention visualizations, and a scored quiz. Built for CSE students with no build step required.",
      tags: ["HTML", "CSS", "JavaScript", "NLP", "LLM"],
      github: "https://github.com/RYTH-07/neural-lens",
      demo: "https://ryth-07.github.io/neural-lens/",
    },
  ];

  return (
    <section id="projects" className="py-20 bg-background">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <h2 className="text-3xl font-bold mb-10">Projects</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {projects.map((project) => (
            <SpotlightCard key={project.title} theme="light" spotlightColor="#3F63AD" intensity={0.6} style={surface} className="!rounded-xl !p-6 flex flex-col">
              <h3 className="font-semibold mb-2">{project.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed flex-1 mb-4">{project.description}</p>
              <p className="text-xs mb-4">{project.tags.join(", ")}</p>
              <div className="flex gap-4">
                <a href={project.github} target="_blank" rel="noopener noreferrer" className={link}>
                  <Github className="w-3.5 h-3.5" /> GitHub
                </a>
                {project.demo && (
                  <a href={project.demo} target="_blank" rel="noopener noreferrer" className={link}>
                    <ExternalLink className="w-3.5 h-3.5" /> Live demo
                  </a>
                )}
              </div>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  );
}
'''

for name, text in FILES.items():
    Path("src/app/components", name).write_text(text.replace("__SPOTLIGHT__", target), encoding="utf-8")
    print("wrote", name)
