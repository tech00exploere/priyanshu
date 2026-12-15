"use client";

export default function SpotlightCard({ children, className = "" }) {
  const handlePointerMove = (event) => {
    const bounds = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--spotlight-x", `${event.clientX - bounds.left}px`);
    event.currentTarget.style.setProperty("--spotlight-y", `${event.clientY - bounds.top}px`);
  };

  return (
    <div
      className={`spotlight-card ${className}`}
      onMouseMove={handlePointerMove}
      onMouseLeave={(event) => {
        event.currentTarget.style.setProperty("--spotlight-x", "50%");
        event.currentTarget.style.setProperty("--spotlight-y", "50%");
      }}
    >
      {children}
    </div>
  );
}
