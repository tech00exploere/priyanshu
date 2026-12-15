"use client";

import { useState } from "react";

const orbitItems = [
  { label: "Go", className: "orbit-go" },
  { label: "React", className: "orbit-react" },
  { label: "AI", className: "orbit-ai" },
  { label: "Flutter", className: "orbit-flutter" },
  { label: "Node", className: "orbit-node" },
  { label: "Python", className: "orbit-python" },
];

export default function HeroVisual() {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handlePointerMove = (event) => {
    if (event.pointerType !== "mouse") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    setTilt({
      x: ((event.clientY - bounds.top) / bounds.height - 0.5) * -9,
      y: ((event.clientX - bounds.left) / bounds.width - 0.5) * 11,
    });
  };

  return (
    <div
      className="hero-3d-scene pointer-events-none absolute -right-3 -top-20 z-0 hidden h-[390px] w-[390px] lg:block"
      aria-hidden="true"
      onPointerMove={handlePointerMove}
      onPointerLeave={() => setTilt({ x: 0, y: 0 })}
    >
      <div className="hero-orbit-glow" />
      <div className="hero-orb-stage" style={{ transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)` }}>
        <div className="hero-orb">
          <div className="hero-orb-core" />
          <div className="hero-orb-ring hero-orb-ring-one" />
          <div className="hero-orb-ring hero-orb-ring-two" />
          <div className="hero-orb-ring hero-orb-ring-three" />
          <span className="hero-orb-cross hero-orb-cross-one" />
          <span className="hero-orb-cross hero-orb-cross-two" />
        </div>
        {orbitItems.map((item) => (
          <span key={item.label} className={`tech-orbit-chip ${item.className}`}>{item.label}</span>
        ))}
        <span className="hero-cube hero-cube-one" />
        <span className="hero-cube hero-cube-two" />
      </div>
      <div className="hero-scene-caption"><span /> SYSTEMS · SOFTWARE · AI</div>
    </div>
  );
}
