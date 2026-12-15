"use client";

import { BrainCircuit, Braces, Code2, Smartphone } from "lucide-react";

const orbitItems = [
  { Icon: Code2, label: "GO", className: "orbit-chip orbit-chip-one" },
  { Icon: Braces, label: "REACT", className: "orbit-chip orbit-chip-two" },
  { Icon: Smartphone, label: "FLUTTER", className: "orbit-chip orbit-chip-three" },
  { Icon: BrainCircuit, label: "PYTHON", className: "orbit-chip orbit-chip-four" },
];

export default function Hero3DVisual() {
  return (
    <div className="hero-3d-visual pointer-events-none absolute right-[-4rem] top-[-8rem] z-0 hidden h-[470px] w-[470px] lg:block" aria-hidden="true">
      <div className="hero-orbit hero-orbit-outer" />
      <div className="hero-orbit hero-orbit-inner" />
      <div className="hero-core-wrap">
        <div className="hero-core">
          <div className="hero-core-face hero-core-face-front" />
          <div className="hero-core-face hero-core-face-back" />
          <div className="hero-core-ring hero-core-ring-one" />
          <div className="hero-core-ring hero-core-ring-two" />
          <div className="hero-core-glow" />
          <span className="hero-core-mark">{"</>"}</span>
        </div>
      </div>
      {orbitItems.map(({ Icon, label, className }) => (
        <div key={label} className={className}>
          <Icon size={17} />
          <span>{label}</span>
        </div>
      ))}
      <span className="hero-orbit-dot hero-orbit-dot-one" />
      <span className="hero-orbit-dot hero-orbit-dot-two" />
    </div>
  );
}
