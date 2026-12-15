"use client";

import { motion } from "framer-motion";
import { BrainCircuit, Code2, Cloud, Database, Layers3, Server, Workflow } from "lucide-react";
import SpotlightCard from "@/components/SpotlightCard";

const skillCategories = [
  { title: "Languages", subtitle: "The tools I think in", icon: Code2, skills: ["C++", "C", "Python", "JavaScript", "TypeScript", "Go", "SQL"], accent: "cyan" },
  { title: "Frontend & Mobile", subtitle: "Interfaces people use", icon: Layers3, skills: ["React", "Next.js", "Tailwind CSS", "Flutter", "Dart"], accent: "blue" },
  { title: "Backend Engineering", subtitle: "The systems behind products", icon: Server, skills: ["Node.js", "Express", "NestJS", "Go Gin", "REST APIs", "WebSockets"], accent: "indigo" },
  { title: "Data & Storage", subtitle: "Persistence and retrieval", icon: Database, skills: ["PostgreSQL", "MongoDB", "MySQL", "Redis", "Drift", "pgvector"], accent: "violet" },
  { title: "AI & Applied ML", subtitle: "Useful intelligence in products", icon: BrainCircuit, skills: ["Gemini API", "RAG", "Embeddings", "Python ML", "Prompt Engineering"], accent: "teal" },
  { title: "Tools & Practices", subtitle: "How I build and ship", icon: Workflow, skills: ["Git", "Docker", "Linux", "Postman", "CI/CD", "Testing"], accent: "sky" },
];

const accentStyles = {
  cyan: "text-cyan-300 border-cyan-300/15 bg-cyan-300/[0.07]",
  blue: "text-blue-300 border-blue-300/15 bg-blue-300/[0.07]",
  indigo: "text-indigo-300 border-indigo-300/15 bg-indigo-300/[0.07]",
  violet: "text-violet-300 border-violet-300/15 bg-violet-300/[0.07]",
  teal: "text-teal-300 border-teal-300/15 bg-teal-300/[0.07]",
  sky: "text-sky-300 border-sky-300/15 bg-sky-300/[0.07]",
};

export default function Skills() {
  return (
    <section id="skills" className="section-shell section-soft scroll-mt-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="section-heading">
          <div className="section-kicker"><span className="section-kicker-dot" /> TOOLKIT</div>
          <h2 className="section-title">Tools for <span className="gradient-text">building end to end.</span></h2>
          <p className="section-description">A practical toolkit across product interfaces, backend systems, databases, and AI-powered features.</p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {skillCategories.map(({ title, subtitle, icon: Icon, skills: items, accent }, index) => (
            <motion.div key={title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.45, delay: index * 0.045 }}>
              <SpotlightCard className="h-full rounded-[1.5rem] border border-white/[0.075] bg-[#0b1321]/75 p-5 transition duration-300 hover:-translate-y-1 hover:border-white/[0.13] sm:p-6">
                <div className="flex items-start gap-3.5">
                  <span className={\`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border \${accentStyles[accent]}\`}>
                    <Icon size={20} />
                  </span>
                  <div className="min-w-0 pt-0.5">
                    <h3 className="font-semibold tracking-tight text-white">{title}</h3>
                    <p className="mt-1 text-xs text-slate-500">{subtitle}</p>
                  </div>
                </div>
                <div className="mt-6 flex flex-wrap gap-2">
                  {items.map((skill) => <span key={skill} className="rounded-lg border border-white/[0.07] bg-white/[0.025] px-2.5 py-1.5 text-xs font-medium text-slate-300 transition hover:border-cyan-300/25 hover:bg-cyan-300/[0.05] hover:text-cyan-100">{skill}</span>)}
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
