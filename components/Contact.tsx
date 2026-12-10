"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { Mail, ArrowUpRight, Check, Calendar } from "lucide-react";
import type { PersonalInfo } from "@/lib/profile";
import { fadeInUp, staggerContainer } from "@/lib/animations";

function TwitterIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="currentColor"
    >
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

const liveCard =
  "group flex flex-1 items-center justify-between p-4 sm:p-5 rounded-2xl bg-zinc-900/45 backdrop-blur-md border border-zinc-800/50 hover:border-zinc-700/60 hover:bg-zinc-800/55 transition-all duration-300 ease-out relative overflow-hidden text-left w-full h-full";
const disabledCard =
  "flex flex-1 items-center justify-between p-4 sm:p-5 rounded-2xl bg-zinc-900/10 border border-zinc-800/30 relative overflow-hidden text-left w-full h-full cursor-not-allowed opacity-50";

function ContactCard({
  icon,
  title,
  subtitle,
  href,
  onClick,
  done,
  disabled,
}: {
  icon: React.ReactNode;
  title: string;
  subtitle: string;
  href?: string;
  onClick?: () => void;
  done?: boolean;
  disabled?: boolean;
}) {
  if (disabled) {
    return (
      <button disabled aria-disabled="true" className={disabledCard}>
        <div className="flex items-center gap-4 z-10 w-full">
          <div className="w-10 h-10 rounded-xl bg-zinc-800/50 flex shrink-0 items-center justify-center border border-zinc-700/30 text-zinc-500">
            {icon}
          </div>
          <div className="flex flex-col flex-1 min-w-0">
            <h4 className="text-sm font-medium text-zinc-500 truncate">{title}</h4>
            <p className="text-[11px] text-zinc-600 mt-0.5 truncate">Unavailable</p>
          </div>
        </div>
      </button>
    );
  }

  const body = (
    <>
      <div className="absolute top-0 right-0 w-32 h-32 bg-zinc-800/20 rounded-full blur-3xl -mr-16 -mt-16 group-hover:bg-zinc-700/30 transition-colors duration-500" />
      <div className="flex items-center gap-4 z-10 w-full">
        <div className="w-10 h-10 rounded-xl bg-zinc-800/80 flex shrink-0 items-center justify-center border border-zinc-700/50 group-hover:scale-110 transition-transform duration-300 text-zinc-300">
          {icon}
        </div>
        <div className="flex flex-col flex-1 min-w-0">
          <h4 className="text-sm font-medium text-[#e4e4e4] group-hover:text-white transition-colors truncate">
            {title}
          </h4>
          <p className="text-[11px] text-zinc-500 mt-0.5 truncate">{subtitle}</p>
        </div>
      </div>
      <div className="relative z-10 shrink-0 ml-2">
        <ArrowUpRight
          size={16}
          className={`text-zinc-600 group-hover:text-zinc-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300 absolute right-0 top-1/2 -translate-y-1/2 ${done ? "opacity-0 scale-50" : "opacity-100 scale-100"}`}
        />
        <Check
          size={16}
          className={`text-green-500 transition-all duration-300 absolute right-0 top-1/2 -translate-y-1/2 ${done ? "opacity-100 scale-100" : "opacity-0 scale-50"}`}
        />
      </div>
    </>
  );

  return href ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={liveCard}>
      {body}
    </a>
  ) : (
    <button onClick={onClick} className={liveCard}>
      {body}
    </button>
  );
}

export default function Contact({ personalInfo }: { personalInfo: PersonalInfo }) {
  const [copied, setCopied] = useState(false);
  const copyEmail = () => {
    navigator.clipboard.writeText(personalInfo.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="mt-24 mb-16">
      <div className="w-full max-w-3xl mx-auto px-6 lg:px-0">
        <div id="contact" />
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          <motion.h2
            variants={fadeInUp}
            className="text-xs text-zinc-600 uppercase tracking-widest mb-4"
          >
            Let&apos;s Work Together
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-4 sm:gap-6 mt-6">
            <motion.div
              variants={fadeInUp}
              className="md:col-span-3 font-(--font-inter) px-6 py-8 sm:px-8 sm:py-10 rounded-2xl bg-linear-to-br from-zinc-900/60 to-zinc-900/35 backdrop-blur-md border border-zinc-800/50 hover:border-zinc-700/50 transition-colors duration-300 flex flex-col justify-between h-full"
            >
              <div>
                <h3 className="text-2xl sm:text-3xl font-medium text-[#f0f0f0] mb-4 leading-snug">
                  Have an idea? <br className="hidden sm:block" /> Let&apos;s build it together.
                </h3>
                <p className="text-sm sm:text-base text-[#a1a1aa] leading-relaxed max-w-sm">
                  {personalInfo.availableForHire
                    ? "I'm currently looking for new opportunities and collaborations. "
                    : ""}
                  Whether you have a project in mind or just want to say hi, I&apos;d love to hear from you.
                </p>
              </div>
              {personalInfo.availableForHire && (
              <div className="pt-8 md:pt-12">
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-zinc-800/50 border border-zinc-700/30">
                    <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                    <span className="text-xs font-medium text-zinc-300">
                      Available for hire
                    </span>
                  </div>
                </div>
              )}
            </motion.div>

            <motion.div
              variants={fadeInUp}
              className="md:col-span-2 flex flex-col gap-3 sm:gap-4 h-full"
            >
              <ContactCard
                icon={<Mail size={18} />}
                title={copied ? "Email Copied!" : "Email Me"}
                subtitle={personalInfo.email}
                onClick={copyEmail}
                done={copied}
                disabled={!personalInfo.email}
              />
              <ContactCard
                icon={
                  <div className="scale-90">
                    <TwitterIcon />
                  </div>
                }
                title="Twitter / X"
                subtitle="Connect directly"
                href={personalInfo.twitter}
                disabled={!personalInfo.twitter}
              />
              {personalInfo.calLink ? (
                <ContactCard
                  icon={<Calendar size={18} />}
                  title="Book a Call"
                  subtitle="Schedule a meeting"
                  href={personalInfo.calLink}
                />
              ) : (
                <ContactCard
                  icon={
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" />
                    </svg>
                  }
                  title="LinkedIn"
                  subtitle="Let's connect"
                  href={personalInfo.linkedin}
                />
              )}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
