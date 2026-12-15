"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, Code2, GitPullRequest, GraduationCap, Layers3 } from "lucide-react";
import SpotlightCard from "@/components/SpotlightCard";

const proofPoints = [
  { value: "500+", label: "DSA problems solved", icon: Code2 },
  { value: "1800+", label: "LeetCode rating", icon: Layers3 },
  { value: "15+", label: "Merged open-source PRs", icon: GitPullRequest },
];

const focusAreas = [
  "Backend development",
  "Full-stack applications",
  "Applied AI & RAG",
  "Open-source collaboration",
];

export default function About() {
  return (
    <section id="about" className="section-shell scroll-mt-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="section-heading">
          <div className="section-kicker"><span className="section-kicker-dot" /> ABOUT ME</div>
          <h2 className="section-title">Curious by nature. <span className="gradient-text">Engineer by practice.</span></h2>
          <p className="section-description">A little context about how I think, what I build, and the problems I enjoy solving.</p>
        </div>

        <div className="grid gap-5 lg:grid-cols-[0.82fr_1.18fr]">
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="relative"
          >
            <div className="about-photo-frame relative mx-auto h-full min-h-[350px] max-w-[450px] overflow-hidden rounded-[1.75rem] border border-white/[0.09] bg-slate-900 lg:max-w-none">
              <Image src="/image/about-img.png" alt="Portrait of Priyanshu" fill sizes="(max-width: 1024px) 90vw, 40vw" className="object-cover object-center transition duration-700 hover:scale-[1.025]" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050b15] via-transparent to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7">
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-300">Based in India</p>
                <h3 className="mt-2 text-2xl font-semibold tracking-tight text-white">Priyanshu Chandra</h3>
                <p className="mt-1 text-sm text-slate-300">CSE · Data Science · AKGEC</p>
              </div>
              <div className="absolute right-4 top-4 rounded-xl border border-white/15 bg-slate-950/60 p-2.5 text-cyan-200 backdrop-blur-md">
                <GraduationCap size={20} />
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="flex flex-col gap-5"
          >
            <SpotlightCard className="rounded-[1.75rem] border border-white/[0.08] bg-[#0b1321]/80 p-6 sm:p-8">
              <p className="text-sm leading-8 text-slate-300 sm:text-base">
                I&apos;m a Computer Science and Engineering student at <span className="font-medium text-white">Ajay Kumar Garg Engineering College</span>.
                I enjoy building the parts of software that make products dependable: APIs,
                data flows, authentication, integrations, and thoughtful interfaces.
              </p>
              <p className="mt-4 text-sm leading-8 text-slate-400 sm:text-base">
                My recent work spans backend development, Flutter applications, AI-assisted
                workflows, and open-source contributions. I learn best by shipping, debugging,
                reading code, and working through problems with other developers.
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                {focusAreas.map((area) => (
                  <span key={area} className="rounded-lg border border-cyan-300/10 bg-cyan-300/[0.045] px-3 py-1.5 text-xs font-medium text-cyan-100/80">{area}</span>
                ))}
              </div>
              <a href="https://github.com/tech00exploere" target="_blank" rel="noopener noreferrer" className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-cyan-300 transition hover:text-cyan-200">
                Explore my GitHub <ArrowUpRight size={16} />
              </a>
            </SpotlightCard>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              {proofPoints.map(({ value, label, icon: Icon }) => (
                <SpotlightCard key={label} className="rounded-2xl border border-white/[0.08] bg-[#0b1321]/75 p-4 sm:p-5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">{value}</span>
                    <Icon size={17} className="shrink-0 text-cyan-300" />
                  </div>
                  <p className="mt-2 text-xs leading-5 text-slate-500">{label}</p>
                </SpotlightCard>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
