"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  Code,
  MapPin,
  Clock,
  Mail as MailIcon,
  FileText,
  Copy,
  Check,
  Calendar,
} from "lucide-react";
import type { PersonalInfo, TechItem } from "@/lib/profile";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import GitHubContributions from "@/components/GitHubContributions";
import GitHubAccounts from "@/components/GitHubAccounts";
import type { ContributionData } from "@/lib/github-contributions";

// ─── Rotating Titles ──────────────────────────────────
function RotatingTitle({ titles }: { titles: string[] }) {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % titles.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [titles.length]);

  return (
    <div className="text-zinc-500 text-sm sm:text-lg">
      <div className="relative h-[1.5em] overflow-hidden w-full">
        {titles.map((title, i) => (
          <div
            key={title}
            className={`absolute left-0 w-full transition-all duration-700 ease-in-out ${
              i === currentIndex
                ? "translate-y-0 opacity-100"
                : i === (currentIndex - 1 + titles.length) % titles.length
                ? "-translate-y-full opacity-0"
                : "translate-y-full opacity-0"
            }`}
          >
            {title}
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Current Time Display ─────────────────────────────
function CurrentTime() {
  const [time, setTime] = useState("");
  const [diff, setDiff] = useState("");

  useEffect(() => {
    const update = () => {
      const indiaTime = new Date(new Date().toLocaleString("en-US", { timeZone: "Asia/Kolkata" }));
      const localTime = new Date();
      
      setTime(
        indiaTime.toLocaleTimeString("en-US", {
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
        })
      );

      // Calculate hour difference
      const offsetIndia = 5.5; // IST is UTC+5.5
      const offsetLocal = -localTime.getTimezoneOffset() / 60;
      const hourDiff = offsetIndia - offsetLocal;

      if (Math.abs(hourDiff) < 0.1) {
        setDiff("same time");
      } else {
        const sign = hourDiff > 0 ? "+" : "";
        // Format to 1 decimal place only if needed
        const formattedDiff = Number.isInteger(hourDiff) ? hourDiff : hourDiff.toFixed(1);
        setDiff(`${sign}${formattedDiff}h`);
      }
    };
    update();
    const interval = setInterval(update, 60000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex items-center gap-1.5 md:gap-2">
      <span className="text-sm text-zinc-300">{time || "..." }</span>
      <span className="text-xs text-zinc-600">{"// "}{diff}</span>
    </div>
  );
}

// ─── Social Icon SVGs ─────────────────────────────────
function TwitterIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="currentColor"
    >
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

function GitHubIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="currentColor"
    >
      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="currentColor"
    >
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

// ─── Info Row Item ─────────────────────────────────────
function InfoItem({
  icon,
  children,
}: {
  icon: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-center gap-2 md:gap-3">
      <span className="flex items-center justify-center w-6 h-6 md:w-[1.6rem] md:h-[1.6rem] border border-[#292929] rounded-lg bg-zinc-800/50">
        {icon}
      </span>
      <div className="flex items-center gap-1.5 md:gap-2">{children}</div>
    </div>
  );
}

// ─── Tooltip bubble ───────────────────────────────────
function Tooltip({ children, shown }: { children: React.ReactNode; shown?: boolean }) {
  return (
    <div
      className={`absolute bottom-full left-1/2 -translate-x-1/2 mb-4 px-3 py-1.5 bg-zinc-800 text-white text-xs font-medium rounded-lg whitespace-nowrap pointer-events-none transition-all duration-100 ease-out z-50 shadow-lg ${
        shown ? "opacity-100 translate-y-0" : "opacity-0 group-hover:opacity-100 translate-y-1 group-hover:translate-y-0"
      }`}
    >
      {children}
      <div
        className="absolute top-full left-1/2 -translate-x-1/2 -mt-px"
        style={{
          width: 0,
          height: 0,
          borderLeft: "6px solid transparent",
          borderRight: "6px solid transparent",
          borderTop: "6px solid rgb(39, 39, 42)",
        }}
      />
    </div>
  );
}

const iconBtn =
  "flex items-center justify-center w-9 h-9 rounded-lg text-[#c7c7c7] hover:text-zinc-300 bg-zinc-900/50 border border-zinc-800/80 hover:border-zinc-700/80 hover:bg-zinc-800/50 transition-all duration-200";
const iconBtnOff =
  "flex items-center justify-center w-9 h-9 rounded-lg text-zinc-700 bg-zinc-900/30 border border-zinc-800/50 cursor-not-allowed";

// ─── Tooltip Icon ─────────────────────────────────────
function TooltipIcon({
  label,
  children,
  href,
  onClick,
  disabled,
}: {
  label: string;
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  disabled?: boolean;
}) {
  const cls = disabled ? iconBtnOff : iconBtn;
  return (
    <div className="relative inline-flex group">
      {disabled ? (
        <button
          className={cls}
          aria-label={`${label} (unavailable)`}
          aria-disabled="true"
          disabled
        >
          {children}
        </button>
      ) : href ? (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={cls}
          aria-label={label}
        >
          {children}
        </a>
      ) : (
        <button className={cls} aria-label={label} onClick={onClick}>
          {children}
        </button>
      )}
      <Tooltip>{disabled ? "Unavailable" : label}</Tooltip>
    </div>
  );
}

// ─── Copyable Email ───────────────────────────────────
function CopyableEmail({ email, className }: { email: string; className?: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button
      onClick={handleCopy}
      className={`group/email relative flex items-center gap-1.5 transition-all ease-in-out ${className}`}
    >
      <span className="truncate">{email}</span>
      <div className="relative w-3.5 h-3.5 flex items-center justify-center overflow-hidden">
        <Copy
          size={14}
          className={`absolute transition-all duration-300 ${
            copied ? "opacity-0 scale-50" : "opacity-40 group-hover/email:opacity-100 scale-100"
          }`}
        />
        <Check
          size={14}
          className={`absolute text-green-500 transition-all duration-300 ${
            copied ? "opacity-100 scale-100" : "opacity-0 scale-50"
          }`}
        />
      </div>
      
      {/* Floating "Copied" badge */}
      <span className={`absolute left-full ml-4 px-2 py-0.5 bg-zinc-800 text-white text-[10px] rounded transition-all duration-300 pointer-events-none ${
        copied ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-2"
      }`}>
        Copied!
      </span>
    </button>
  );
}

// ─── Copyable Tooltip Icon ────────────────────────────
function CopyableTooltipIcon({
  label,
  value,
  children,
  disabled,
}: {
  label: string;
  value: string;
  children: React.ReactNode;
  disabled?: boolean;
}) {
  const [copied, setCopied] = useState(false);
  const cls = disabled ? iconBtnOff : iconBtn;

  const handleCopy = () => {
    if (disabled) return;
    navigator.clipboard.writeText(value);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative inline-flex group">
      <button
        className={cls}
        aria-label={disabled ? `${label} (unavailable)` : label}
        aria-disabled={disabled || undefined}
        disabled={disabled}
        onClick={handleCopy}
      >
        {copied ? (
          <Check size={18} className="text-green-500 animate-in zoom-in duration-300" />
        ) : (
          children
        )}
      </button>
      <Tooltip shown={copied}>
        {copied ? "Copied!" : disabled ? "Unavailable" : label}
      </Tooltip>
    </div>
  );
}

// ─── Tech Stack Icon ──────────────────────────────────
function TechIcon({
  name,
  icon,
  invert,
}: {
  name: string;
  icon: string;
  invert?: boolean;
}) {
  return (
    <div className="relative inline-flex group">
      <Image
        alt={name}
        className="w-5.5 h-5.5 sm:w-9 sm:h-9 object-contain hover:scale-110 transition-transform duration-200 cursor-pointer"
        src={icon}
        width={36}
        height={36}
        style={invert ? { filter: "invert(1)" } : undefined}
      />
      <Tooltip>{name}</Tooltip>
    </div>
  );
}

// ═══════════════════════════════════════════════════════
// MAIN HERO COMPONENT
// ═══════════════════════════════════════════════════════
export default function Hero({
  personalInfo,
  techStack,
  contributions,
  showContact,
}: {
  personalInfo: PersonalInfo;
  techStack: TechItem[];
  contributions: ContributionData | null;
  // False when the page has no Contact section to jump to.
  showContact: boolean;
}) {
  return (
    <section className="md:pt-36 pt-30 pb-4">
      <div className="w-full max-w-3xl mx-auto px-6 lg:px-0">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
        >
          {/* ── Profile Header ─────────────────────── */}
          <motion.div
            variants={fadeInUp}
            className="md:mb-8 mb-6 flex flex-row items-stretch gap-3.5 md:gap-4"
          >
            {/* Avatar */}
            <div className="w-14 sm:w-16 relative rounded-xl overflow-hidden border border-zinc-800 shrink-0 bg-zinc-800">
              {personalInfo.avatar ? (
                <Image
                  src={personalInfo.avatar}
                  alt={personalInfo.name}
                  fill
                  className="w-full h-full object-cover"
                  priority
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-lg sm:text-xl font-(--font-inter) text-zinc-300 bg-gradient-to-br from-zinc-700 to-zinc-900">
                  {personalInfo.name
                    .split(" ")
                    .map((part) => part[0])
                    .join("")}
                </div>
              )}
            </div>

            <div className="flex flex-col md:gap-1 gap-0.5 flex-1">
              <div className="flex items-start sm:items-center gap-2 sm:gap-3 flex-col sm:flex-row">
                <h1 className="text-2xl font-(--font-inter) sm:text-3xl md:text-4xl tracking-normal text-[#f0f0f0]">
                  {personalInfo.name}
                </h1>
                {personalInfo.availableForHire && (
                  <div className="hidden md:flex items-center gap-1.5 px-2 py-1 rounded-full bg-zinc-800/50 border border-zinc-700/50">
                    <div className="w-2 h-2 rounded-full bg-green-700" />
                    <span className="text-xs font-(--font-inter) text-zinc-400">
                      Available for work
                    </span>
                  </div>
                )}
              </div>
              <RotatingTitle titles={personalInfo.rotatingTitles} />
            </div>
          </motion.div>

          {/* ── Info Grid ──────────────────────────── */}
          <motion.div variants={fadeInUp} className="md:mb-10 mb-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Left column */}
              <div className="space-y-1.5">
                <InfoItem
                  icon={
                    <Code size={14} className="text-zinc-400" strokeWidth={1.5} />
                  }
                >
                  <span className="text-xs md:text-sm text-[#b2b2b2]">
                    {personalInfo.title}
                  </span>
                </InfoItem>
                <InfoItem
                  icon={
                    <MapPin
                      size={14}
                      className="text-zinc-400"
                      strokeWidth={1.5}
                    />
                  }
                >
                  <span className="text-xs md:text-sm text-[#b2b2b2]">
                    {personalInfo.location}
                  </span>
                </InfoItem>
                <InfoItem
                  icon={
                    <MailIcon
                      size={14}
                      className="text-zinc-400"
                      strokeWidth={1.5}
                    />
                  }
                >
                  {personalInfo.email ? (
                    <CopyableEmail
                      email={personalInfo.email}
                      className="text-xs md:text-sm text-[#b2b2b2] hover:text-zinc-200"
                    />
                  ) : (
                    <span className="text-xs md:text-sm text-zinc-700 cursor-not-allowed">
                      Unavailable
                    </span>
                  )}
                </InfoItem>
              </div>

              {/* Right column — hidden on mobile */}
              <div className="space-y-1.5 hidden md:block">
                <InfoItem
                  icon={
                    <Clock
                      size={14}
                      className="text-zinc-400"
                      strokeWidth={1.5}
                    />
                  }
                >
                  <CurrentTime />
                </InfoItem>
              </div>
            </div>
          </motion.div>

          {/* ── Bio with inline tech badges ────────── */}
          <motion.div variants={fadeInUp} className="md:mb-8 mb-5">
            <p className="text-[#b2b2b2] leading-[2.3] sm:leading-[2.3] text-[0.76rem] sm:text-[15px]">
              {personalInfo.bio}{" "}
              {personalInfo.inlineTechBadges.map((badge, i) => (
                <span key={badge.name}>
                  &nbsp;
                  <a
                    href={badge.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-1 sm:gap-1.5 px-1.5 sm:px-2 rounded cursor-pointer hover:opacity-80 transition-all ease-in-out ${badge.bgClass} ${badge.textClass} border border-dashed h-[23px] sm:h-[31px] overflow-visible`}
                    style={{ borderColor: "rgba(255, 255, 255, 0.12)" }}
                  >
                    { /* Render the icon if available */ }
                    {badge.icon && (
                      <Image
                        src={badge.icon}
                        alt={badge.name}
                        width={14}
                        height={14}
                        className="w-3.5 h-3.5 sm:w-4 sm:h-4 object-contain"
                      />
                    )}
                    <span
                      className={`${badge.textClass} text-[11px] sm:text-sm`}
                    >
                      {badge.name}
                    </span>
                  </a>
                  {i < personalInfo.inlineTechBadges.length - 1 && (
                    <span>
                      {i === personalInfo.inlineTechBadges.length - 2
                        ? ", and "
                        : ", "}
                    </span>
                  )}
                </span>
              ))}
              . {personalInfo.bioSuffix}
            </p>
          </motion.div>

          {/* ── Buttons Row ────────────────────────── */}
          <motion.div
            variants={fadeInUp}
            className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-2"
          >
            {/* Primary buttons */}
            <div className="flex items-center gap-2 flex-wrap">
              {personalInfo.resume ? (
                <a
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-2 px-3 sm:px-3.5 py-2 rounded-lg text-[#c7c7c7] hover:text-zinc-200 bg-zinc-900/50 border border-zinc-800/80 hover:border-zinc-700/80 hover:bg-zinc-800/50 transition-all duration-200"
                  href={personalInfo.resume}
                >
                  <FileText size={16} strokeWidth={1.5} />
                  <span className="text-[13px] font-light tracking-wide">
                    Resume
                  </span>
                </a>
              ) : (
                <button
                  disabled
                  aria-disabled="true"
                  className="flex items-center gap-2 px-3 sm:px-3.5 py-2 rounded-lg text-zinc-700 bg-zinc-900/30 border border-zinc-800/50 cursor-not-allowed"
                >
                  <FileText size={16} strokeWidth={1.5} />
                  <span className="text-[13px] font-light tracking-wide">
                    Resume
                  </span>
                </button>
              )}
              {personalInfo.calLink && (
                <a
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-2 px-3 sm:px-3.5 py-2 rounded-lg text-[#c7c7c7] hover:text-zinc-200 bg-zinc-900/50 border border-zinc-800/80 hover:border-zinc-700/80 hover:bg-zinc-800/50 transition-all duration-200"
                  href={personalInfo.calLink}
                >
                  <Calendar size={16} strokeWidth={1.5} />
                  <span className="text-[13px] font-light tracking-wide">
                    Book a Call
                  </span>
                </a>
              )}
              {showContact && (
                <a
                  className="group flex items-center gap-2 px-3 sm:px-3.5 py-2 rounded-lg text-[#c7c7c7] hover:text-zinc-200 bg-zinc-900/50 border border-zinc-800/80 hover:border-zinc-700/80 hover:bg-zinc-800/50 transition-all duration-200"
                  href="#contact"
                >
                  <MailIcon size={16} strokeWidth={1.5} />
                  <span className="text-[13px] font-light tracking-wide">
                    Contact
                  </span>
                </a>
              )}
            </div>

            {/* Social icon buttons */}
            <div className="flex items-center gap-2 flex-wrap">
              <div className="hidden sm:block w-px h-5 bg-zinc-800 mx-1" />
              <TooltipIcon label="LinkedIn" href={personalInfo.linkedin}>
                <LinkedInIcon />
              </TooltipIcon>
              <GitHubAccounts accounts={personalInfo.githubAccounts} buttonClassName={iconBtn}>
                <GitHubIcon />
              </GitHubAccounts>
              <TooltipIcon
                label="X (Twitter)"
                href={personalInfo.twitter}
                disabled={!personalInfo.twitter}
              >
                <TwitterIcon />
              </TooltipIcon>
              <CopyableTooltipIcon
                label="Email"
                value={personalInfo.email}
                disabled={!personalInfo.email}
              >
                <MailIcon size={18} strokeWidth={2} />
              </CopyableTooltipIcon>
            </div>
          </motion.div>

          {/* ── GitHub Contributions ───────────────── */}
          <motion.div variants={fadeInUp} className="mt-13">
            <GitHubContributions
              usernames={personalInfo.githubAccounts.map((a) => a.username)}
              initialData={contributions}
            />
          </motion.div>

          {/* ── Tech Stack ─────────────────────────── */}
          <motion.div variants={fadeInUp} className="mt-10">
            <h2 className="text-xs text-zinc-600 uppercase tracking-widest mb-4">
              Tech Stack
            </h2>
            <div className="flex opacity-95 flex-wrap gap-3 sm:gap-4 items-center">
              {techStack.map((tech) => (
                <TechIcon
                  key={tech.name}
                  name={tech.name}
                  icon={tech.icon}
                  invert={tech.invert}
                />
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
