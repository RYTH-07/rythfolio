import { ArrowUpRight, Github, Globe, Play } from "lucide-react";
import { motion } from "motion/react";
import { projects, type Project } from "../data/projects";

const pill = "inline-flex items-center gap-1 rounded-md bg-black/90 px-2 py-1 text-[11px] font-medium text-white hover:bg-black";

function Cover({ project }: { project: Project }) {
  return (
    <div className="relative aspect-[16/10] overflow-hidden bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-700">
      {project.image ? (
        <motion.img src={project.image} alt={project.title} className={project.fit === "contain" ? "h-full w-full object-contain bg-gradient-to-br from-gray-900 to-gray-950" : "h-full w-full object-cover object-top"} whileHover={{ scale: 1.05 }} transition={{ duration: 0.4 }} />
      ) : (
        <div className="grid h-full place-items-center text-5xl font-bold text-white/90 [background-image:radial-gradient(rgba(255,255,255,0.18)_1px,transparent_1px)] [background-size:16px_16px]">
          {project.title.split(/[ :]/)[0]}
        </div>
      )}
      <div className="absolute right-3 top-3 flex gap-2">
        {project.website && <a href={project.website} target="_blank" rel="noopener noreferrer" className={pill}><Globe className="h-3 w-3" /> Website</a>}
        {project.demo && <a href={project.demo} target="_blank" rel="noopener noreferrer" className={pill}><Play className="h-3 w-3" /> Demo</a>}
        {project.source && <a href={project.source} target="_blank" rel="noopener noreferrer" className={pill}><Github className="h-3 w-3" /> Source</a>}
      </div>
    </div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="py-20 bg-white dark:bg-gray-950">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="mb-12 text-center">
          <span className="inline-block rounded-full bg-gray-900 px-3 py-1 text-xs font-semibold text-white dark:bg-white dark:text-gray-900">My Projects</span>
          <h2 className="mt-4 text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white">Check out my latest work</h2>
          <p className="mt-3 text-gray-500 dark:text-gray-400 max-w-xl mx-auto">Built across academic and personal contexts. Here are a few of my favorites.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {projects.map((project, i) => (
            <motion.article key={project.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: (i % 2) * 0.12 }} whileHover={{ y: -6 }}
              className="group flex flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm hover:shadow-xl hover:shadow-blue-500/10 dark:border-gray-800 dark:bg-gray-900">
              <Cover project={project} />
              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-semibold text-gray-900 dark:text-white">{project.title}</h3>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-gray-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
                {project.period && <p className="mt-1 text-xs text-gray-400">{project.period}</p>}
                <p className="mt-3 flex-1 text-sm leading-relaxed text-gray-500 dark:text-gray-400">{project.description}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.tags.map((t) => (
                    <span key={t} className="rounded-md border border-gray-200 px-2 py-0.5 text-xs text-gray-700 dark:border-gray-700 dark:text-gray-300">{t}</span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
