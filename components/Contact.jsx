"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Github, Linkedin, Code2, Sparkles } from "lucide-react";

const links = [
  {
    label: "LinkedIn",
    detail: "Professional updates & opportunities",
    href: "https://www.linkedin.com/in/priyanshu-chandra-6420b2230/",
    icon: Linkedin,
  },
  {
    label: "GitHub",
    detail: "Code, contributions & experiments",
    href: "https://github.com/tech00exploere",
    icon: Github,
  },
  {
    label: "LeetCode",
    detail: "Problem solving & DSA practice",
    href: "https://leetcode.com/u/pcodeing06/",
    icon: Code2,
  },
];

export default function Contact() {
  return (
    <section id="contact" className="section-shell scroll-mt-28 pb-24 sm:pb-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="contact-panel relative overflow-hidden rounded-[2rem] border border-cyan-400/15 px-6 py-10 sm:px-10 sm:py-14 lg:px-14"
        >
          <div className="pointer-events-none absolute -right-20 -top-28 h-72 w-72 rounded-full bg-cyan-400/10 blur-[100px]" />
          <div className="pointer-events-none absolute -bottom-32 left-1/3 h-64 w-64 rounded-full bg-blue-500/10 blur-[100px]" />

          <div className="relative grid gap-10 lg:grid-cols-[1fr_0.9fr] lg:items-end">
            <div>
              <div className="section-kicker">
                <Sparkles size={14} />
                LET&apos;S CONNECT
              </div>
              <h2 className="mt-5 max-w-2xl text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
                Have a problem worth
                <span className="gradient-text"> solving together?</span>
              </h2>
              <p className="mt-5 max-w-xl text-sm leading-7 text-slate-400 sm:text-base">
                I&apos;m open to software engineering opportunities, thoughtful collaborations,
                and conversations about backend systems, AI, and developer tools.
              </p>
              <a
                href="https://www.linkedin.com/in/priyanshu-chandra-6420b2230/"
                target="_blank"
                rel="noopener noreferrer"
                className="button-primary mt-7 inline-flex w-full items-center justify-center gap-2 sm:w-auto"
              >
                Start a conversation
                <ArrowUpRight size={17} />
              </a>
            </div>

            <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
              {links.map(({ label, detail, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3 rounded-2xl border border-white/[0.07] bg-slate-950/50 p-4 transition duration-300 hover:-translate-y-0.5 hover:border-cyan-300/30 hover:bg-slate-900/80"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-cyan-300/15 bg-cyan-300/[0.07] text-cyan-300">
                    <Icon size={18} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-semibold text-slate-100">{label}</span>
                    <span className="mt-1 block text-xs text-slate-500">{detail}</span>
                  </span>
                  <ArrowUpRight size={16} className="shrink-0 text-slate-500 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-cyan-300" />
                </a>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
