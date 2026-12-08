"use client";

import { useEffect, useState, useCallback, useRef } from "react";
import Link from "next/link";
import type { PersonalInfo, NavLink } from "@/lib/profile";

const chars = "zacksaw11zacksaw11zacksaw11";

function ScrambleText({ text }: { text: string }) {
  const [displayText, setDisplayText] = useState(text);
  const [isScrambling, setIsScrambling] = useState(false);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const iterationRef = useRef(0);

  const startScramble = useCallback(() => {
    if (isScrambling) return;
    setIsScrambling(true);
    iterationRef.current = 0;

    intervalRef.current = setInterval(() => {
      setDisplayText(() =>
        text
          .split("")
          .map((char, index) => {
            if (index < iterationRef.current) {
              return text[index];
            }
            return chars[Math.floor(Math.random() * chars.length)];
          })
          .join("")
      );

      iterationRef.current += 1 / 3;

      if (iterationRef.current >= text.length) {
        if (intervalRef.current) clearInterval(intervalRef.current);
        setIsScrambling(false);
        setDisplayText(text);
      }
    }, 30);
  }, [text, isScrambling]);

  const stopScramble = useCallback(() => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    setIsScrambling(false);
    setDisplayText(text);
  }, [text]);

  useEffect(() => {
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  return (
    <span
      onMouseEnter={startScramble}
      onMouseLeave={stopScramble}
      className="inline-block select-none"
    >
      {displayText}
    </span>
  );
}

export default function Navbar({
  personalInfo,
  navLinks,
}: {
  personalInfo: PersonalInfo;
  navLinks: NavLink[];
}) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 border-b transition-all duration-300 ${
        scrolled
          ? "bg-black/50 backdrop-blur-xl border-white/[0.06]"
          : "bg-transparent border-transparent"
      }`}
    >
      <div className="w-full max-w-3xl mx-auto px-6 lg:px-0">
        <div className="flex items-center justify-between h-16">
          {/* Left: terminal-style name */}
          <Link
            className="text-sm font-medium tracking-tight text-zinc-300 hover:text-zinc-100 transition-colors"
            href="/"
          >
            <span className="text-zinc-500">~/</span>
            <span className="md:hidden">
              <ScrambleText text={personalInfo.shortName} />
            </span>
            <span className="hidden md:inline-block">
              <ScrambleText text={personalInfo.fullHandle} />
            </span>
          </Link>

          {/* Right: nav links */}
          <div className="flex items-center gap-3 md:gap-6 pr-1 md:pr-3">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                className="relative text-xs md:text-sm transition-colors text-zinc-400 hover:text-zinc-200 after:content-[''] after:absolute after:w-0 after:-bottom-0.5 after:left-0 after:h-px after:bg-current after:transition-all md:hover:after:w-full"
                href={link.href}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
}
