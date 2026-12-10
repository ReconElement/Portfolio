"use client";

import { useEffect, useRef } from "react";

/*
 * A horizontal steam engine drawn in thin white lines, running behind the page.
 *
 * Motion follows real slider-crank geometry: the flywheel turns at a steady
 * rate, the crank pin sits on it, and the crosshead (and the piston joined to
 * it by the piston rod) is wherever the connecting rod of fixed length puts it.
 * The slide valve runs a quarter turn ahead of the crank, the belt drives a
 * smaller pulley and a ball governor, and the chimney puffs on every stroke.
 *
 * All motion is written straight to SVG attributes from one requestAnimationFrame
 * loop (no React re-renders). It pauses while the tab is hidden and stays still
 * for visitors who ask for reduced motion.
 */

const W = 1600;
const H = 900;

// Crankshaft and flywheel
const CX = 1230;
const CY = 560;
const WHEEL_R = 205;
const CRANK_R = 62; // crank throw: the piston stroke is twice this
const ROD_L = 300; // connecting rod length
const PISTON_ROD = 270; // crosshead to piston face

// Belt pulley and governor
const PX = 1480;
const PY = 250;
const PULLEY_R = 38;
const DRIVE_R = 72; // pulley on the crankshaft that the belt runs on

const REV_SECONDS = 2.6;
const PUFFS = 7;

function crossheadX(theta: number) {
  const s = CRANK_R * Math.sin(theta);
  return CX + CRANK_R * Math.cos(theta) - Math.sqrt(ROD_L * ROD_L - s * s);
}

// Outer tangent points between the two belt pulleys (computed once).
function beltLines() {
  const dx = PX - CX;
  const dy = PY - CY;
  const d = Math.hypot(dx, dy);
  const base = Math.atan2(dy, dx);
  const off = Math.acos((DRIVE_R - PULLEY_R) / d);
  return [1, -1].map((side) => {
    const a = base + side * off;
    return {
      x1: CX + DRIVE_R * Math.cos(a),
      y1: CY + DRIVE_R * Math.sin(a),
      x2: PX + PULLEY_R * Math.cos(a),
      y2: PY + PULLEY_R * Math.sin(a),
    };
  });
}

const BELT = beltLines();
const SPOKES = Array.from({ length: 10 }, (_, i) => (i * Math.PI * 2) / 10);
const RIVETS = [170, 230, 290, 350, 410, 470];

export default function SteamEngine() {
  const wheel = useRef<SVGGElement>(null);
  const pulley = useRef<SVGGElement>(null);
  const piston = useRef<SVGGElement>(null);
  const crosshead = useRef<SVGGElement>(null);
  const rod = useRef<SVGLineElement>(null);
  const valve = useRef<SVGGElement>(null);
  const valveRod = useRef<SVGLineElement>(null);
  const needle = useRef<SVGLineElement>(null);
  const belt = useRef<SVGGElement>(null);
  const govL = useRef<SVGGElement>(null);
  const govR = useRef<SVGGElement>(null);
  const fire = useRef<SVGPathElement>(null);
  const puffs = useRef<(SVGCircleElement | null)[]>([]);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const born: number[] = Array(PUFFS).fill(-1e9);
    let next = 0;
    let lastStroke = -1;
    let raf = 0;
    const start = performance.now();

    const draw = (now: number) => {
      const t = (now - start) / 1000;
      const theta = reduce ? 0.7 : (t / REV_SECONDS) * Math.PI * 2;
      const deg = (theta * 180) / Math.PI;

      // Flywheel, crank pin and connecting rod
      wheel.current?.setAttribute("transform", `rotate(${deg} ${CX} ${CY})`);
      const pinX = CX + CRANK_R * Math.cos(theta);
      const pinY = CY + CRANK_R * Math.sin(theta);
      const xh = crossheadX(theta);
      rod.current?.setAttribute("x1", xh.toFixed(1));
      rod.current?.setAttribute("x2", pinX.toFixed(1));
      rod.current?.setAttribute("y2", pinY.toFixed(1));
      const rest = CX - ROD_L; // crosshead position the drawing is laid out at
      crosshead.current?.setAttribute("transform", `translate(${(xh - rest).toFixed(1)} 0)`);
      piston.current?.setAttribute("transform", `translate(${(xh - rest).toFixed(1)} 0)`);

      // Slide valve: a quarter turn ahead of the crank
      const v = 16 * Math.cos(theta + Math.PI / 2);
      valve.current?.setAttribute("transform", `translate(${v.toFixed(1)} 0)`);
      valveRod.current?.setAttribute("x2", (CX + 24 * Math.cos(theta + Math.PI / 2)).toFixed(1));
      valveRod.current?.setAttribute("y2", (CY + 24 * Math.sin(theta + Math.PI / 2)).toFixed(1));

      // Belt, pulley and governor
      const ratio = DRIVE_R / PULLEY_R;
      pulley.current?.setAttribute("transform", `rotate(${deg * ratio} ${PX} ${PY})`);
      belt.current?.setAttribute("stroke-dashoffset", (-(t * DRIVE_R * Math.PI * 2) / REV_SECONDS).toFixed(1));
      const spin = Math.sin(theta * ratio);
      govL.current?.setAttribute("transform", `translate(${(-26 * spin).toFixed(1)} 0)`);
      govR.current?.setAttribute("transform", `translate(${(26 * spin).toFixed(1)} 0)`);

      // Gauge needle quivers around working pressure; fire flickers
      const quiver = reduce ? 0 : Math.sin(t * 9) * 3 + Math.sin(t * 23) * 1.5;
      needle.current?.setAttribute("transform", `rotate(${(38 + quiver).toFixed(1)} 330 330)`);
      if (fire.current) {
        const f = reduce ? 0 : Math.sin(t * 11) * 5 + Math.sin(t * 17) * 3;
        fire.current.setAttribute(
          "d",
          `M84 612 Q96 ${590 - f} 106 606 Q118 ${578 + f} 130 604 Q142 ${586 - f} 152 612`
        );
      }

      // A puff of smoke on every stroke (twice a revolution)
      if (!reduce) {
        const stroke = Math.floor(theta / Math.PI);
        if (stroke !== lastStroke) {
          lastStroke = stroke;
          born[next] = t;
          next = (next + 1) % PUFFS;
        }
      }
      puffs.current.forEach((c, i) => {
        if (!c) return;
        const age = (t - born[i]) / 3.2;
        if (age < 0 || age > 1) {
          c.setAttribute("opacity", "0");
          return;
        }
        c.setAttribute("cx", (170 + 70 * age + 10 * Math.sin(age * 6 + i)).toFixed(1));
        c.setAttribute("cy", (215 - 190 * age).toFixed(1));
        c.setAttribute("r", (10 + 38 * age).toFixed(1));
        c.setAttribute("opacity", (1 - age).toFixed(2));
      });

      if (!reduce) raf = requestAnimationFrame(draw);
    };

    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, []);

  const rest = CX - ROD_L;

  return (
    <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none select-none" aria-hidden="true">
      <svg
        viewBox={`0 0 ${W} ${H}`}
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 w-full h-full"
        style={{ opacity: 0.13 }}
        fill="none"
        stroke="#ffffff"
        strokeWidth={1.6}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* ---------------- bed and foundations ---------------- */}
        <path d="M40 790 H1560" />
        <path d="M40 800 H1560" strokeDasharray="2 10" />
        <path d="M560 790 V640 H860 V790" />
        <path d="M1150 790 L1185 610 H1275 L1310 790" />

        {/* ---------------- boiler ---------------- */}
        <rect x={70} y={440} width={450} height={200} rx={100} />
        {RIVETS.map((x) => (
          <path key={x} d={`M${x} 444 V636`} strokeDasharray="1 9" />
        ))}
        <path d="M70 620 H180 V790" />
        <path d="M76 640 V790" />
        {/* firebox door and fire */}
        <rect x={80} y={660} width={80} height={60} rx={6} />
        <path ref={fire} d="M84 612 Q96 590 106 606 Q118 578 130 604 Q142 586 152 612" />
        {/* chimney */}
        <path d="M150 446 L158 230 H182 L190 446" />
        <path d="M146 230 H194 M150 220 H190" />
        {/* steam dome and safety valve */}
        <path d="M290 446 Q290 392 330 392 Q370 392 370 446" />
        <path d="M430 446 V418 M420 418 H440 M430 418 V398" />
        {/* pressure gauge */}
        <path d="M330 392 V364" />
        <circle cx={330} cy={330} r={34} />
        <path d="M306 330 A24 24 0 0 1 354 330" strokeDasharray="2 5" />
        <line ref={needle} x1={330} y1={330} x2={330} y2={304} />
        <circle cx={330} cy={330} r={3} />
        {/* steam pipe to the valve chest */}
        <path d="M352 404 H700 V488" />
        <path d="M352 414 H690 V488" />

        {/* ---------------- cylinder and valve chest ---------------- */}
        <rect x={580} y={520} width={260} height={80} rx={6} />
        <path d="M596 520 V600 M824 520 V600" />
        <rect x={620} y={488} width={150} height={32} rx={4} />
        <g ref={valve}>
          <rect x={666} y={496} width={58} height={18} rx={3} />
          <path d="M724 505 H880" />
        </g>
        {/* valve rod down to the eccentric on the crankshaft */}
        <line ref={valveRod} x1={880} y1={505} x2={CX} y2={CY + 24} strokeDasharray="6 6" />
        {/* piston inside the cylinder (drawn at the crosshead's rest position) */}
        <g ref={piston}>
          <rect x={rest - PISTON_ROD - 14} y={526} width={28} height={68} rx={3} />
          <path d={`M${rest - PISTON_ROD + 14} 560 H${rest}`} />
        </g>
        {/* gland */}
        <rect x={840} y={548} width={22} height={24} rx={3} />

        {/* ---------------- slide bars and crosshead ---------------- */}
        <path d={`M870 538 H${CX - 210} M870 582 H${CX - 210}`} />
        <g ref={crosshead}>
          <rect x={rest - 22} y={540} width={44} height={40} rx={4} />
          <circle cx={rest} cy={CY} r={5} />
        </g>

        {/* ---------------- connecting rod ---------------- */}
        <line ref={rod} x1={rest} y1={CY} x2={CX + CRANK_R} y2={CY} strokeWidth={2.4} />

        {/* ---------------- flywheel ---------------- */}
        <g ref={wheel}>
          <circle cx={CX} cy={CY} r={WHEEL_R} strokeWidth={2.4} />
          <circle cx={CX} cy={CY} r={WHEEL_R - 18} />
          {SPOKES.map((a) => (
            <path
              key={a}
              d={`M${CX + 30 * Math.cos(a)} ${CY + 30 * Math.sin(a)} L${CX + (WHEEL_R - 18) * Math.cos(a)} ${CY + (WHEEL_R - 18) * Math.sin(a)}`}
            />
          ))}
          <circle cx={CX} cy={CY} r={DRIVE_R} strokeDasharray="4 6" />
          <circle cx={CX} cy={CY} r={30} />
          {/* crank web and pin */}
          <path d={`M${CX} ${CY} L${CX + CRANK_R} ${CY}`} strokeWidth={6} strokeOpacity={0.6} />
          <circle cx={CX + CRANK_R} cy={CY} r={9} />
        </g>
        <circle cx={CX} cy={CY} r={10} />

        {/* ---------------- belt, pulley and governor ---------------- */}
        <g ref={belt} strokeDasharray="14 10">
          {BELT.map((b, i) => (
            <line key={i} x1={b.x1} y1={b.y1} x2={b.x2} y2={b.y2} />
          ))}
        </g>
        <g ref={pulley}>
          <circle cx={PX} cy={PY} r={PULLEY_R} />
          {[0, 1, 2, 3].map((i) => (
            <path
              key={i}
              d={`M${PX} ${PY} L${PX + PULLEY_R * Math.cos((i * Math.PI) / 2)} ${PY + PULLEY_R * Math.sin((i * Math.PI) / 2)}`}
            />
          ))}
        </g>
        <path d={`M${PX} ${PY} V120`} />
        <path d={`M${PX - 40} 210 L${PX - 60} 250 M${PX + 40} 210 L${PX + 60} 250`} />
        <g ref={govL}>
          <path d={`M${PX} 130 L${PX - 30} 180`} />
          <circle cx={PX - 34} cy={188} r={11} />
        </g>
        <g ref={govR}>
          <path d={`M${PX} 130 L${PX + 30} 180`} />
          <circle cx={PX + 34} cy={188} r={11} />
        </g>

        {/* ---------------- smoke ---------------- */}
        {Array.from({ length: PUFFS }, (_, i) => (
          <circle
            key={i}
            ref={(el) => {
              puffs.current[i] = el;
            }}
            cx={170}
            cy={215}
            r={10}
            opacity={0}
          />
        ))}
      </svg>
    </div>
  );
}
