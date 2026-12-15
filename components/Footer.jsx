import { ArrowUpRight, Code2, Github, Linkedin } from "lucide-react";

const socialLinks = [
  { label: "GitHub", href: "https://github.com/tech00exploere", icon: Github },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/priyanshu-chandra-6420b2230/", icon: Linkedin },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/[0.07] bg-[#050a13]">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-5 py-9 sm:px-8 md:flex-row md:items-center md:justify-between">
        <div>
          <a href="/#home" className="inline-flex items-center gap-2.5 text-lg font-semibold tracking-tight text-white transition hover:text-cyan-200">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-cyan-300/15 bg-cyan-300/[0.06] text-cyan-300">
              <Code2 size={16} />
            </span>
            Priyanshu<span className="-ml-2 text-cyan-300">.dev</span>
          </a>
          <p className="mt-2 text-xs leading-6 text-slate-500">
            Building useful software, learning in public, and getting better one commit at a time.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {socialLinks.map(({ label, href, icon: Icon }) => (
            <a key={label} href={href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl border border-white/[0.08] bg-white/[0.025] px-3.5 py-2.5 text-xs font-medium text-slate-400 transition hover:border-cyan-300/25 hover:text-cyan-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/60">
              <Icon size={15} /> {label} <ArrowUpRight size={12} />
            </a>
          ))}
          <a href="#home" className="rounded-xl border border-white/[0.08] px-3.5 py-2.5 text-xs font-medium text-slate-500 transition hover:border-white/20 hover:text-white">
            Back to top ↑
          </a>
        </div>
      </div>

      <div className="border-t border-white/[0.05] px-5 py-4 text-center text-[11px] text-slate-600">
        © {new Date().getFullYear()} Priyanshu Chandra. Designed and built with Next.js.
      </div>
    </footer>
  );
}
