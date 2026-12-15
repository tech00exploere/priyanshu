"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import ParticleField from "@/components/ParticleField";
import Hero3DVisual from "@/components/Hero3DVisual";
import {
  ArrowDown,
  ArrowUpRight,
  Braces,
  Check,
  Command,
  FileText,
  Github,
  Linkedin,
  Terminal,
} from "lucide-react";

const commandOutput = {
  help: ["Available commands:", "  about      A little about me", "  skills     Explore my toolkit", "  projects   See what I build", "  leetcode   Problem-solving profile", "  contact    Start a conversation"],
  about: ["Priyanshu Chandra", "Software engineering student focused on backend systems, full-stack products and applied AI."],
  skills: ["Core: C++, Go, Python, JavaScript, TypeScript", "Build: Node.js, Express, Next.js, Flutter", "Data: PostgreSQL, MongoDB, Redis, MySQL"],
  projects: ["Kisaan-Setu  Agritech marketplace", "Connectly  Real-time messaging platform", "JobSearch.AI  AI-assisted job search"],
  leetcode: ["500+ DSA problems solved", "LeetCode rating: 1800+"],
  contact: ["Best way to connect: LinkedIn", "linkedin.com/in/priyanshu-chandra-6420b2230"],
};

export default function Hero() {
  const [command, setCommand] = useState("");
  const [terminalResult, setTerminalResult] = useState(null);

  const runCommand = (event) => {
    event.preventDefault();
    const normalized = command.trim().toLowerCase();
    if (!normalized) return;
    const result = commandOutput[normalized] || ["Command not found.", "Type help to see available commands."];
    setTerminalResult({ command: normalized, lines: result });
    setCommand("");
  };

  return (
    <section id="home" className="hero-section relative isolate overflow-hidden scroll-mt-24">
      <ParticleField />
      <Hero3DVisual />
      <div className="hero-grid pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="hero-glow hero-glow-cyan pointer-events-none absolute" aria-hidden="true" />
      <div className="hero-glow hero-glow-blue pointer-events-none absolute" aria-hidden="true" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 pb-20 pt-28 sm:px-8 sm:pb-24 sm:pt-32 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:pt-36">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10"
        >
          <div className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-emerald-400/20 bg-emerald-400/[0.07] px-3.5 py-2 text-xs font-medium text-emerald-300 shadow-[0_0_36px_rgba(16,185,129,0.06)]">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-50" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            Open to software engineering opportunities
          </div>

          <p className="mb-4 font-mono text-sm tracking-wide text-cyan-300">
            Hello, I&apos;m Priyanshu Chandra <span className="text-slate-600">/</span> Developer
          </p>

          <h1 className="max-w-3xl text-[clamp(2.8rem,6vw,5.35rem)] font-semibold leading-[1.04] tracking-[-0.055em] text-white">
            I build software
            <span className="hero-heading-accent block">that solves real problems.</span>
          </h1>

          <p className="mt-7 max-w-xl text-base leading-8 text-slate-400 sm:text-lg">
            I&apos;m a computer science student focused on backend engineering, full-stack
            products, and practical AI. I enjoy turning complex problems into software
            that people can actually use.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a href="#projects" className="button-primary group">
              Explore my work
              <ArrowUpRight size={17} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
            <a
              href="/image/priyanshuOnWork2.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="button-secondary"
            >
              <FileText size={16} />
              View resume
            </a>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm text-slate-500">
            <a href="https://github.com/tech00exploere" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 transition hover:text-white">
              <Github size={16} /> GitHub
            </a>
            <a href="https://www.linkedin.com/in/priyanshu-chandra-6420b2230/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 transition hover:text-white">
              <Linkedin size={16} /> LinkedIn
            </a>
            <span className="hidden h-4 w-px bg-slate-800 sm:block" />
            <span className="inline-flex items-center gap-2 font-mono text-xs text-slate-500">
              <Braces size={15} className="text-cyan-400" />
              Backend · Full-stack · AI
            </span>
          </div>

          <a href="#about" className="mt-12 hidden w-fit items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-slate-600 transition hover:text-cyan-300 lg:inline-flex">
            Scroll to explore <ArrowDown size={14} />
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 28, scale: 0.985 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ delay: 0.16, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 mx-auto w-full max-w-[590px] lg:mx-0"
        >
          <div className="terminal-halo pointer-events-none absolute -inset-5 rounded-[2rem] opacity-70 blur-2xl" />
          <div className="terminal-window spotlight-card relative overflow-hidden rounded-2xl border border-white/[0.11] bg-[#090f1c]/95 shadow-[0_32px_100px_rgba(0,0,0,0.48)] backdrop-blur-xl">
            <div className="flex items-center justify-between border-b border-white/[0.07] bg-white/[0.025] px-4 py-3.5 sm:px-5">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-[#ff625a]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#ffc14d]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#36c96b]" />
                <span className="ml-3 font-mono text-[11px] text-slate-500">priyanshu@dev — zsh</span>
              </div>
              <div className="flex items-center gap-1.5 rounded-md border border-white/[0.08] bg-white/[0.04] px-2 py-1 font-mono text-[10px] text-slate-500">
                <Command size={11} /> interactive
              </div>
            </div>

            <div className="space-y-5 p-5 sm:p-7">
              <div className="flex items-center gap-2 font-mono text-xs text-slate-500">
                <span className="text-emerald-400">➜</span>
                <span>~/portfolio</span>
                <span className="text-slate-700">git:(portfolio)</span>
              </div>

              <div>
                <div className="mb-3 flex items-center gap-2 font-mono text-sm text-slate-200">
                  <span className="text-cyan-300">$</span>
                  <span>whoami</span>
                </div>
                <div className="rounded-xl border border-white/[0.07] bg-slate-950/70 p-4 sm:p-5">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-lg font-semibold tracking-tight text-white">Priyanshu Chandra</p>
                      <p className="mt-1 text-sm text-slate-400">Software Engineer · CSE (Data Science)</p>
                    </div>
                    <span className="rounded-lg border border-cyan-300/15 bg-cyan-300/[0.07] p-2 text-cyan-300">
                      <Terminal size={18} />
                    </span>
                  </div>
                  <div className="mt-5 grid grid-cols-2 gap-3">
                    <div className="rounded-lg border border-white/[0.06] bg-white/[0.025] p-3">
                      <p className="text-xl font-semibold tracking-tight text-white">500+</p>
                      <p className="mt-1 text-[11px] text-slate-500">DSA problems</p>
                    </div>
                    <div className="rounded-lg border border-white/[0.06] bg-white/[0.025] p-3">
                      <p className="text-xl font-semibold tracking-tight text-white">1800+</p>
                      <p className="mt-1 text-[11px] text-slate-500">LeetCode rating</p>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <div className="mb-3 flex items-center gap-2 font-mono text-sm text-slate-200">
                  <span className="text-cyan-300">$</span>
                  <span>./explore --interactive</span>
                </div>
                <div className="min-h-[145px] rounded-xl border border-white/[0.07] bg-slate-950/70 p-4 font-mono text-xs leading-6">
                  <p className="text-slate-500">Try a command to explore my portfolio:</p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {["help", "skills", "projects", "leetcode", "contact"].map((item) => (
                      <button
                        key={item}
                        type="button"
                        onClick={() => setTerminalResult({ command: item, lines: commandOutput[item] })}
                        className="rounded-md border border-cyan-300/15 bg-cyan-300/[0.05] px-2.5 py-1 text-[11px] text-cyan-200 transition hover:border-cyan-300/40 hover:bg-cyan-300/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/60"
                      >
                        {item}
                      </button>
                    ))}
                  </div>
                  {terminalResult && (
                    <div className="mt-4 border-t border-white/[0.07] pt-3" aria-live="polite">
                      <p className="text-slate-400"><span className="text-emerald-400">$</span> {terminalResult.command}</p>
                      {terminalResult.lines.map((line, index) => (
                        <p key={index} className="text-slate-300">{line}</p>
                      ))}
                    </div>
                  )}
                  <form onSubmit={runCommand} className="mt-4 flex items-center gap-2 border-t border-white/[0.07] pt-3">
                    <label htmlFor="terminal-command" className="shrink-0 text-emerald-400">$</label>
                    <input
                      id="terminal-command"
                      value={command}
                      onChange={(event) => setCommand(event.target.value)}
                      placeholder="type help and press enter"
                      autoComplete="off"
                      spellCheck="false"
                      className="min-w-0 flex-1 bg-transparent text-slate-200 outline-none placeholder:text-slate-700"
                    />
                    <button type="submit" aria-label="Run terminal command" className="rounded-md p-1.5 text-slate-500 transition hover:bg-white/[0.06] hover:text-cyan-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/60">
                      <Check size={14} />
                    </button>
                  </form>
                </div>
              </div>
            </div>
            <div className="flex items-center justify-between border-t border-white/[0.07] px-5 py-3 font-mono text-[10px] text-slate-600">
              <span>BUILDING WITH CURIOSITY</span>
              <span className="flex items-center gap-1.5"><span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> all systems nominal</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
