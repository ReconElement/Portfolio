"use client";

import { useEffect, useRef } from "react";

/*
 * The Canon de 75 modèle 1897 ("French 75") in thin white lines: a schematic
 * side cutaway of its hydropneumatic recoil system, drawn as a decoration in
 * the same style as SteamEngine. Not to scale.
 *
 * It runs a firing cycle: the eccentric-screw breech swings open, the spent
 * case is thrown out, a round slides in, the breech closes, the gun fires.
 * The barrel recoils fast along the cradle, dragging the recoil piston
 * through the oil cylinder; the oil pushes the floating piston, which
 * compresses the air; the air then pushes everything back while the carriage
 * stays still. The French 75 was the first field gun whose carriage did not
 * jump on firing.
 *
 * One requestAnimationFrame loop writes SVG attributes directly. It pauses
 * with the tab and holds still for prefers-reduced-motion.
 */

const W = 1600;
const H = 900;
const TILT = -6; // barrel elevation, degrees
const PIVOT = { x: 760, y: 520 }; // trunnion
const RECOIL = 210; // how far the barrel runs back, px
const CYCLE = 4.4; // seconds per shot
const PUFFS = 6;
const WHEEL = { x: 720, y: 652, r: 132 };
const SPOKES = Array.from({ length: 12 }, (_, i) => (i * Math.PI * 2) / 12);

const clamp = (v: number) => Math.max(0, Math.min(1, v));
const easeOut = (v: number) => 1 - Math.pow(1 - v, 3);
const easeInOut = (v: number) => (v < 0.5 ? 4 * v * v * v : 1 - Math.pow(-2 * v + 2, 3) / 2);

export default function FrenchGun() {
  const barrel = useRef<SVGGElement>(null);
  const breech = useRef<SVGGElement>(null);
  const round = useRef<SVGGElement>(null);
  const casing = useRef<SVGGElement>(null);
  const recoilPiston = useRef<SVGGElement>(null);
  const floatPiston = useRef<SVGGElement>(null);
  const air = useRef<SVGGElement>(null);
  const oil = useRef<SVGRectElement>(null);
  const flash = useRef<SVGGElement>(null);
  const puffs = useRef<(SVGCircleElement | null)[]>([]);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const born: number[] = Array(PUFFS).fill(-1e9);
    let lastShot = -1;
    let raf = 0;
    const start = performance.now();

    const draw = (now: number) => {
      const t = reduce ? 0 : (now - start) / 1000;
      const shot = Math.floor(t / CYCLE);
      const c = reduce ? 3.9 : t - shot * CYCLE; // time inside this cycle

      // Breech: open 0–0.6 s, closed again 1.4–1.8 s (rotation of the eccentric screw)
      const open = clamp(c / 0.6) - clamp((c - 1.4) / 0.4);
      breech.current?.setAttribute("transform", `rotate(${(110 * easeInOut(clamp(open))).toFixed(1)} 498 454)`);

      // Spent case thrown back and down as the breech opens (not before the first shot)
      if (casing.current) {
        const e = clamp((c - 0.15) / 0.9);
        const show = shot > 0 && !reduce && e > 0 && e < 1;
        const x = 470 - 330 * e;
        const y = 454 + 300 * e * e - 90 * e;
        casing.current.setAttribute("transform", `translate(${(x - 470).toFixed(1)} ${(y - 454).toFixed(1)}) rotate(${(-200 * e).toFixed(1)} 430 454)`);
        casing.current.setAttribute("opacity", show ? (1 - e * 0.6).toFixed(2) : "0");
      }

      // New round slides in 0.6–1.4 s and disappears into the chamber
      if (round.current) {
        const l = easeInOut(clamp((c - 0.6) / 0.8));
        round.current.setAttribute("transform", `translate(${(-300 * (1 - l)).toFixed(1)} 0)`);
        round.current.setAttribute("opacity", c > 0.5 && c < 1.5 ? "1" : "0");
      }

      // Fire at 2.0 s: fast recoil (0.12 s), slow counter-recoil (1.3 s)
      let r = 0;
      if (c >= 2.0 && c < 2.12) r = easeOut((c - 2.0) / 0.12);
      else if (c >= 2.12) r = 1 - easeInOut(clamp((c - 2.12) / 1.3));
      if (reduce) r = 0;
      const dx = -RECOIL * r;
      barrel.current?.setAttribute("transform", `translate(${dx.toFixed(1)} 0)`);
      recoilPiston.current?.setAttribute("transform", `translate(${dx.toFixed(1)} 0)`);
      // The oil pushed out of the recoil cylinder drives the floating piston, squeezing the air
      const fp = 120 * r;
      floatPiston.current?.setAttribute("transform", `translate(${fp.toFixed(1)} 0)`);
      oil.current?.setAttribute("width", (430 + fp).toFixed(1));
      air.current?.setAttribute("transform", `translate(${fp.toFixed(1)} 0) scale(${(1 - fp / 200).toFixed(3)} 1)`);
      air.current?.setAttribute("transform-origin", "1112 547");

      // Muzzle flash and smoke
      const f = c >= 2.0 && c < 2.16 && !reduce ? 1 - (c - 2.0) / 0.16 : 0;
      flash.current?.setAttribute("opacity", f.toFixed(2));
      if (!reduce && shot !== lastShot && c >= 2.0) {
        lastShot = shot;
        for (let i = 0; i < PUFFS; i++) born[i] = t + i * 0.05;
      }
      puffs.current.forEach((el, i) => {
        if (!el) return;
        const age = (t - born[i]) / 2.4;
        if (age < 0 || age > 1) {
          el.setAttribute("opacity", "0");
          return;
        }
        const spread = (i - PUFFS / 2) * 14;
        el.setAttribute("cx", (1450 + 160 * age + spread * age).toFixed(1));
        el.setAttribute("cy", (402 - 150 * age - Math.abs(spread) * age).toFixed(1));
        el.setAttribute("r", (8 + 46 * age).toFixed(1));
        el.setAttribute("opacity", (1 - age).toFixed(2));
      });

      if (!reduce) raf = requestAnimationFrame(draw);
    };

    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, []);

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
        {/* ---------------- ground ---------------- */}
        <path d="M40 790 H1560" />
        <path d="M40 800 H1560" strokeDasharray="2 10" />

        <g transform="translate(110 0)">
        {/* ---------------- trail and spade ---------------- */}
        <path d={`M${WHEEL.x - 20} ${WHEEL.y - 10} L190 770`} />
        <path d={`M${WHEEL.x - 10} ${WHEEL.y + 18} L210 782`} />
        <path d="M190 770 L172 800 L232 800 L210 782" />
        <path d="M250 748 L270 770" />

        {/* ---------------- shield ---------------- */}
        <path d="M790 352 L812 346 L824 640 L800 646 Z" />
        <path d="M800 400 L816 396" strokeDasharray="2 6" />

        {/* ---------------- wheel (stays still: the carriage does not move) ---------------- */}
        <circle cx={WHEEL.x} cy={WHEEL.y} r={WHEEL.r} strokeWidth={2.4} />
        <circle cx={WHEEL.x} cy={WHEEL.y} r={WHEEL.r - 14} />
        {SPOKES.map((a) => (
          <path
            key={a}
            d={`M${WHEEL.x + 22 * Math.cos(a)} ${WHEEL.y + 22 * Math.sin(a)} L${WHEEL.x + (WHEEL.r - 14) * Math.cos(a)} ${WHEEL.y + (WHEEL.r - 14) * Math.sin(a)}`}
          />
        ))}
        <circle cx={WHEEL.x} cy={WHEEL.y} r={22} />
        <circle cx={WHEEL.x} cy={WHEEL.y} r={6} />
        {/* axle to trunnion */}
        <path d={`M${WHEEL.x} ${WHEEL.y} L${PIVOT.x} ${PIVOT.y + 40}`} />

        {/* ---------------- elevated gun: cradle, recoil system, barrel ---------------- */}
        <g transform={`rotate(${TILT} ${PIVOT.x} ${PIVOT.y})`}>
          {/* elevating arc */}
          <path d="M880 560 A150 150 0 0 1 700 600" strokeDasharray="3 7" />

          {/* cradle (fixed) */}
          <rect x={470} y={478} width={720} height={84} rx={8} />

          {/* recoil (oil) cylinder, upper */}
          <rect x={540} y={486} width={620} height={30} rx={6} />
          {/* recoil piston and rod: tied to the barrel, so it moves with it */}
          <g ref={recoilPiston}>
            <rect x={1080} y={489} width={16} height={24} rx={2} />
            <path d="M1096 501 H1196 V470" />
          </g>

          {/* oil passage down to the recuperator */}
          <path d="M556 516 V532 M566 516 V532" />

          {/* recuperator, lower: oil | floating piston | compressed air */}
          <rect x={540} y={532} width={620} height={30} rx={6} />
          <rect ref={oil} x={546} y={536} width={430} height={22} rx={3} strokeDasharray="1 5" />
          <g ref={floatPiston}>
            <rect x={978} y={534} width={12} height={26} rx={2} />
          </g>
          <g ref={air}>
            {[1010, 1040, 1070, 1100, 1130].map((x, i) => (
              <circle key={x} cx={x} cy={i % 2 ? 541 : 553} r={2.5} />
            ))}
          </g>

          {/* barrel, breech and the round in the chamber (all recoil together) */}
          <g ref={barrel}>
            <path d="M470 430 L1440 440 L1440 468 L470 478 Z" strokeWidth={2.2} />
            <path d="M520 454 H1440" strokeDasharray="10 8" />
            <path d="M1380 438 V470 M1300 437 V471" />
            <path d="M470 430 V478" />
            {/* eccentric screw breech */}
            <g ref={breech}>
              <circle cx={498} cy={454} r={22} />
              <circle cx={505} cy={454} r={9} />
              <path d="M498 432 V476" strokeDasharray="2 4" />
            </g>
            {/* breech lever */}
            <path d="M476 470 L452 500" />
            {/* muzzle flash */}
            <g ref={flash} opacity={0}>
              {[-40, -20, 0, 20, 40].map((a) => (
                <path
                  key={a}
                  d={`M1446 454 L${(1446 + 70 * Math.cos((a * Math.PI) / 180)).toFixed(1)} ${(454 + 70 * Math.sin((a * Math.PI) / 180)).toFixed(1)}`}
                  strokeWidth={2.4}
                />
              ))}
              <circle cx={1470} cy={454} r={18} />
            </g>
          </g>

          {/* round being loaded */}
          <g ref={round} opacity={0}>
            <rect x={472} y={444} width={120} height={20} rx={3} />
            <path d="M592 444 Q632 454 592 464" />
            <path d="M490 444 V464" />
          </g>

          {/* spent case flying out */}
          <g ref={casing} opacity={0}>
            <rect x={410} y={446} width={90} height={16} rx={3} />
            <path d="M424 446 V462" />
          </g>
        </g>

        {/* ---------------- smoke ---------------- */}
        {Array.from({ length: PUFFS }, (_, i) => (
          <circle
            key={i}
            ref={(el) => {
              puffs.current[i] = el;
            }}
            cx={1450}
            cy={402}
            r={8}
            opacity={0}
          />
        ))}
        </g>
      </svg>
    </div>
  );
}
