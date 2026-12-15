"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Bot, Boxes, ExternalLink, Github, MessageCircle, Sprout } from "lucide-react";
import SpotlightCard from "@/components/SpotlightCard";

const projectVisuals = {
  "Kisaan-Setu": { icon: Sprout, label: "AGRITECH MARKETPLACE", accent: "from-emerald-400/20 via-teal-400/10 to-transparent", tiles: ["Farmers", "Buyers", "Market insights"], code: "marketplace.connect()" },
  Connectly: { icon: MessageCircle, label: "REAL-TIME NETWORK", accent: "from-indigo-400/20 via-blue-400/10 to-transparent", tiles: ["Messages", "Presence", "Connections"], code: "socket.emit('message')" },
  "JobSearch.AI": { icon: Bot, label: "AI-POWERED WORKFLOW", accent: "from-cyan-400/20 via-violet-400/10 to-transparent", tiles: ["Role matching", "Resume insights", "Recommendations"], code: "candidate.match(role)" },
};
const defaultVisual = { icon: Boxes, label: "ENGINEERING PROJECT", accent: "from-cyan-400/20 via-blue-400/10 to-transparent", tiles: ["Application", "API", "Data"], code: "system.initialize()" };

export default function Projects({ projects: projectItems = [] }) {
  return (
    <section id="projects" className="section-shell scroll-mt-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="section-heading">
          <div className="section-kicker"><span className="section-kicker-dot" /> SELECTED WORK</div>
          <h2 className="section-title">A few things I&apos;ve <span className="gradient-text">put into the world.</span></h2>
          <p className="section-description">Products and experiments where I&apos;ve worked across interfaces, APIs, data, and integrations.</p>
        </div>

        <div className="grid gap-5 lg:grid-cols-3">
          {projectItems.map((project, index) => {
            const visual = projectVisuals[project.title] || defaultVisual;
            const Icon = visual.icon;
            const techList = project.technologies ? project.technologies.split(",").map((item) => item.trim()) : [];
            const descriptions = Array.isArray(project.description) ? project.description.slice(0, 2) : [project.description];

            return (
              <motion.article key={project.id} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.12 }} transition={{ duration: 0.5, delay: index * 0.07 }} className="h-full">
                <SpotlightCard className="project-card group flex h-full flex-col overflow-hidden rounded-[1.6rem] border border-white/[0.08] bg-[#0b1321]/85 transition duration-300 hover:-translate-y-1 hover:border-cyan-300/25 hover:shadow-[0_24px_65px_rgba(0,0,0,0.25)]">
                  <div className={\`project-visual relative min-h-[210px] overflow-hidden border-b border-white/[0.07] bg-gradient-to-br \${visual.accent}\`}>
                    <div className="absolute inset-0 bg-[linear-gradient(rgba(148,163,184,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(148,163,184,0.035)_1px,transparent_1px)] bg-[size:26px_26px]" />
                    <div className="relative z-10 flex items-center justify-between px-5 pt-5">
                      <span className="rounded-full border border-white/[0.12] bg-slate-950/55 px-3 py-1.5 font-mono text-[9px] tracking-[0.15em] text-slate-300 backdrop-blur">{visual.label}</span>
                      <span className="rounded-xl border border-white/[0.12] bg-slate-950/55 p-2.5 text-cyan-200 backdrop-blur"><Icon size={18} /></span>
                    </div>
                    <div className="project-visual-window absolute inset-x-5 bottom-5 rounded-xl border border-white/[0.12] bg-[#07101c]/90 p-4 shadow-2xl backdrop-blur transition duration-500 group-hover:scale-[1.02]">
                      <div className="mb-4 flex items-center gap-1.5">
                        <span className="h-1.5 w-1.5 rounded-full bg-rose-400/80" />
                        <span className="h-1.5 w-1.5 rounded-full bg-amber-300/80" />
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-300/80" />
                        <span className="ml-2 font-mono text-[9px] text-slate-600">overview</span>
                      </div>
                      <div className="grid grid-cols-3 gap-2">
                        {visual.tiles.map((tile, tileIndex) => (
                          <div key={tile} className="rounded-lg border border-white/[0.07] bg-white/[0.025] px-2 py-3 text-center">
                            <span className={tileIndex === 0 ? "mx-auto mb-2 block h-1.5 w-8 rounded-full bg-cyan-300/70" : tileIndex === 1 ? "mx-auto mb-2 block h-1.5 w-6 rounded-full bg-blue-300/70" : "mx-auto mb-2 block h-1.5 w-7 rounded-full bg-violet-300/70"} />
                            <span className="block text-[9px] leading-4 text-slate-400">{tile}</span>
                          </div>
                        ))}
                      </div>
                      <p className="mt-3 truncate font-mono text-[9px] text-cyan-200/70">{visual.code}</p>
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col p-5 sm:p-6">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-cyan-300/70">0{index + 1} / FEATURED</p>
                        <h3 className="mt-2 text-xl font-semibold tracking-tight text-white">{project.title}</h3>
                      </div>
                      <span className="mt-1 rounded-lg border border-emerald-300/15 bg-emerald-300/[0.06] px-2 py-1 text-[9px] font-semibold uppercase tracking-wider text-emerald-200/80">Built</span>
                    </div>

                    <ul className="mt-4 flex-1 space-y-3 text-sm leading-6 text-slate-400">
                      {descriptions.map((description, descriptionIndex) => (
                        <li key={descriptionIndex} className="flex gap-2.5"><span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-300/70" /><span>{description}</span></li>
                      ))}
                    </ul>

                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {techList.slice(0, 5).map((technology) => <span key={technology} className="rounded-md border border-white/[0.07] bg-white/[0.025] px-2 py-1 text-[10px] font-medium text-slate-400">{technology}</span>)}
                      {techList.length > 5 && <span className="rounded-md border border-white/[0.07] bg-white/[0.025] px-2 py-1 text-[10px] text-slate-500">+{techList.length - 5}</span>}
                    </div>

                    <div className="mt-6 flex items-center gap-2 border-t border-white/[0.07] pt-4">
                      {project.live && <a href={project.live} target="_blank" rel="noopener noreferrer" className="button-project-primary">Live preview <ExternalLink size={13} /></a>}
                      {project.github && <a href={project.github} target="_blank" rel="noopener noreferrer" aria-label={\`View \${project.title} source code on GitHub\`} className="button-project-secondary"><Github size={15} /> Code <ArrowUpRight size={13} /></a>}
                    </div>
                  </div>
                </SpotlightCard>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
