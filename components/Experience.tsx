"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import type { Experience as ExperienceEntry } from "@/lib/profile";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import { ChevronDown, Link as LinkIcon } from "lucide-react";

export default function Experience({
  experiences,
}: {
  experiences: ExperienceEntry[];
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="mt-10 font-[var(--font-inter)]">
      <div className="w-full max-w-3xl mx-auto px-6 lg:px-0">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "0px 0px -100px 0px" }}
          style={{ willChange: "transform, opacity" }}
        >
          <motion.h2
            variants={fadeInUp}
            className="text-xs text-zinc-600 uppercase tracking-widest mb-4"
          >
            Experience
          </motion.h2>

          <div className="space-y-4">
            {experiences.map((exp, index) => {
              const isOpen = openIndex === index;

              return (
                <motion.div
                  key={exp.role + exp.company}
                  variants={fadeInUp}
                  style={{
                    willChange: "transform, opacity",
                    // Force GPU rendering in Safari early
                    WebkitTransform: "translateZ(0)",
                  }}
                  className={`group rounded-2xl bg-zinc-900/45 backdrop-blur-md border transition-colors duration-300 ${
                    isOpen
                      ? "border-zinc-700/60 bg-zinc-900/60"
                      : "border-zinc-800/50 hover:border-zinc-700/40 hover:bg-zinc-900/55"
                  }`}
                >
                  {/* A div, not a button, so the company link can sit inside
                      it (a link inside a button is invalid HTML). The chevron
                      is the keyboard-focusable toggle; its click bubbles here. */}
                  <div
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    className="w-full text-left py-5 px-6 flex flex-col sm:flex-row sm:items-start gap-3 sm:gap-4 relative cursor-pointer"
                  >
                    {/* Company logo */}
                    <div className="w-10 h-10 sm:w-12 sm:h-12 shrink-0 rounded-xl bg-zinc-800/10 border border-zinc-700/10 flex items-center justify-center overflow-hidden relative">
                      {exp.companyLogo ? (
                        <Image
                          src={exp.companyLogo}
                          alt={`${exp.company} logo`}
                          fill
                          className="object-cover"
                        />
                      ) : (
                        <div className="w-full h-full bg-zinc-800 flex items-center justify-center text-zinc-500 text-xs">
                          {exp.company.charAt(0)}
                        </div>
                      )}
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-start sm:items-center gap-2 flex-col sm:flex-row flex-wrap">
                        <h3 className="text-sm sm:text-base font-medium text-zinc-100 italic">
                          {exp.role}
                          {exp.url && isOpen && (
                            <a
                              href={exp.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={(e) => e.stopPropagation()}
                              aria-label={`Open ${new URL(exp.url).host}`}
                              title={new URL(exp.url).host}
                              className="ml-2 inline-flex align-middle p-0.5 text-zinc-600 hover:text-zinc-300 transition duration-200 starting:opacity-0"
                            >
                              <LinkIcon size={14} strokeWidth={1.75} aria-hidden="true" />
                            </a>
                          )}
                        </h3>
                      </div>
                      <div className="flex items-center gap-2 mt-1 text-xs sm:text-sm flex-wrap">
                        <span className={`font-medium text-[#b2b2b2]`}>
                          {exp.company}
                        </span>
                        <span className="text-zinc-500">•</span>
                        <span className={`text-zinc-600`}>
                          {exp.location}
                          {exp.location && exp.type ? ", " : ""}
                          {exp.type}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 self-end sm:self-start">
                      <span className={`text-[10px] sm:text-xs text-zinc-600 whitespace-nowrap shrink-0 mt-1 font-mono`}>
                        {exp.period}
                      </span>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-label={`${isOpen ? "Hide" : "Show"} details for ${exp.role}`}
                        className="text-zinc-600 group-hover:text-zinc-400 p-1 transition-transform duration-300"
                        style={{
                          transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
                        }}
                      >
                        <ChevronDown size={18} strokeWidth={1.5} />
                      </button>
                    </div>
                  </div>

                  <div
                    className="accordion-body"
                    style={{
                      display: "grid",
                      gridTemplateRows: isOpen ? "1fr" : "0fr",
                      opacity: isOpen ? 1 : 0,
                      willChange: "grid-template-rows, opacity",
                      transition:
                        "grid-template-rows 0.35s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.25s ease",
                    }}
                  >
                    <div style={{ overflow: "hidden" }}>
                      <div className="px-6 pb-6 pt-1 ml-0 sm:ml-16">
                        {/* Description */}
                        <p
                          className="text-[#b2b2b2] text-xs sm:text-sm leading-relaxed mb-4 font-light"
                          dangerouslySetInnerHTML={{ __html: exp.description }}
                        />

                        {/* Bullet points */}
                        <ul className="space-y-2">
                          {exp.bullets.map((bullet) => (
                            <li
                              key={bullet}
                              className="flex items-start gap-3 text-xs text-[#b2b2b2]/90 hover:text-zinc-200 transition-colors duration-200"
                            >
                              <span className="mt-[6px] w-1.5 h-[1.5px] bg-zinc-600 shrink-0" />
                              <span
                                className="leading-relaxed"
                                dangerouslySetInnerHTML={{ __html: bullet }}
                              />
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
