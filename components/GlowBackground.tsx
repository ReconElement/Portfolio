"use client";

export default function GlowBackground() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none select-none">
      {/* SVG grid pattern */}
      <svg className="absolute w-0 h-0">
        <defs>
          <pattern
            id="grid-pattern"
            width="70"
            height="70"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 80 0 L 0 0 0 80"
              fill="none"
              stroke="rgba(255,255,255,0.03)"
              strokeWidth="1"
            />
          </pattern>
        </defs>
      </svg>

      {/* Grid overlay */}
      <svg className="absolute inset-0 w-full h-full opacity-80">
        <rect width="100%" height="100%" fill="url(#grid-pattern)" />
      </svg>

      {/* Floating gradient orbs */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Purple orb — top-left */}
        <div
          className="absolute w-[800px] h-[800px] -top-[200px] -left-[200px] opacity-20"
          style={{
            background:
              "radial-gradient(circle, rgba(118, 75, 162, 0.4) 0%, transparent 70%)",
            willChange: "transform",
            animation: "float 20s ease-in-out infinite",
          }}
        />

        {/* Pink orb — center-right */}
        <div
          className="absolute w-[600px] h-[600px] top-[30%] -right-[200px] opacity-20"
          style={{
            background:
              "radial-gradient(circle, rgba(250, 32, 210, 0.1) 0%, transparent 70%)",
            willChange: "transform",
            animation: "float 25s ease-in-out infinite reverse",
          }}
        />

        {/* Blue orb — bottom-left */}
        <div
          className="absolute w-[500px] h-[500px] bottom-[0%] left-[10%] opacity-20"
          style={{
            background:
              "radial-gradient(circle, rgba(79, 172, 254, 0.15) 0%, transparent 70%)",
            willChange: "transform",
            animation: "float 18s ease-in-out infinite",
          }}
        />
      </div>
    </div>
  );
}
