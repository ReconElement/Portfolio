"use client";

import { useRef, useEffect, useState } from "react";
import Image from "next/image";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { Globe, Maximize2 } from "lucide-react";
import type { Project } from "@/lib/profile";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import ProjectVideoLightbox, {
  projectVideoLayoutId,
} from "@/components/ProjectVideoLightbox";

function GitHubLinkIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
    </svg>
  );
}

// Tooltip wrapper for project link icons
function ProjectLink({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="relative inline-flex group/link">
      <a
        target="_blank"
        rel="noopener noreferrer"
        className="text-zinc-500 hover:text-zinc-300 transition-colors ease-out"
        href={href}
      >
        {children}
      </a>
      <div 
        className="absolute bottom-full left-1/2 -translate-x-1/2 mb-4 px-3 py-1.5 bg-zinc-800 text-white text-xs font-medium rounded-lg whitespace-nowrap pointer-events-none transition-all duration-100 ease-out z-50 opacity-0 translate-y-1 group-hover/link:opacity-100 group-hover/link:translate-y-0"
        style={{
          boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.3), 0 2px 4px -1px rgba(0, 0, 0, 0.2)"
        }}
      >
        {label}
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
    </div>
  );
}

// Tech icon with tooltip for project cards
function ProjectTechIcon({
  name,
  icon,
  invert,
  tooltip,
}: {
  name: string;
  icon: string;
  invert?: boolean;
  tooltip?: string;
}) {
  return (
    <div className="relative inline-flex group/tech">
      <Image
        alt={name}
        className="w-6 h-6 object-contain hover:scale-110 transition-transform duration-150 ease-out cursor-pointer"
        src={icon}
        width={24}
        height={24}
        style={
          invert
            ? { filter: "invert(1)", opacity: 0.85 }
            : undefined
        }
      />
      <div 
        className="absolute bottom-full left-1/2 -translate-x-1/2 mb-4 px-3 py-1.5 bg-zinc-800 text-white text-xs font-medium rounded-lg whitespace-nowrap pointer-events-none transition-all duration-100 ease-out z-50 opacity-0 translate-y-1 group-hover/tech:opacity-100 group-hover/tech:translate-y-0"
        style={{
          boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.3), 0 2px 4px -1px rgba(0, 0, 0, 0.2)"
        }}
      >
        {tooltip || name}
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
    </div>
  );
}

// Video component that plays when in view
function ProjectVideo({
  src,
  title,
  isPaused,
}: {
  src: string;
  title: string;
  isPaused?: boolean;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const isInView = useInView(videoRef, { amount: 0.6 });

  useEffect(() => {
    if (videoRef.current) {
      if (isInView && !isPaused) {
        videoRef.current.play().catch(err => console.error("Video play failed:", err));
      } else {
        videoRef.current.pause();
      }
    }
  }, [isInView, isPaused]);

  return (
    <video
      ref={videoRef}
      src={src}
      title={title}
      muted
      loop
      playsInline
      className="w-full h-full object-cover"
    />
  );
}

export default function Projects({ projects }: { projects: Project[] }) {
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  return (
    <section className="mt-20">
      <div className="w-full max-w-3xl mx-auto px-6 lg:px-0">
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
            Featured Projects
          </motion.h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {projects.map((project) => (
              <motion.div
                key={project.title}
                variants={fadeInUp}
                className="group relative font-geist rounded-xl bg-zinc-900/45 backdrop-blur-md border border-zinc-800/50 hover:border-zinc-700/40 hover:bg-zinc-900/55 ease-out transition-all duration-200 flex flex-col h-full"
              >
                {/* Project Image/Video */}
                {project.video ? (
                  <motion.button
                    type="button"
                    layoutId={projectVideoLayoutId(project.title)}
                    onClick={(e) => {
                      triggerRef.current = e.currentTarget;
                      setActiveProject(project);
                    }}
                    aria-haspopup="dialog"
                    aria-label={`Expand ${project.title} video`}
                    className="group/video relative w-full h-40 sm:h-50 overflow-hidden rounded-t-xl bg-zinc-800/50 cursor-pointer focus-visible:outline-2 focus-visible:outline-zinc-500"
                  >
                    <div className="w-full h-full transition-transform duration-300 ease-out group-hover/video:scale-[1.03]">
                      <ProjectVideo
                        src={project.video}
                        title={project.title}
                        isPaused={activeProject?.title === project.title}
                      />
                    </div>
                    <div
                      aria-hidden="true"
                      className="absolute bottom-3 right-3 p-2 rounded-lg bg-black/50 text-zinc-300 opacity-0 group-hover/video:opacity-100 group-focus-visible/video:opacity-100 transition-opacity duration-200 ease-out pointer-events-none"
                    >
                      <Maximize2 size={14} strokeWidth={2} />
                    </div>
                  </motion.button>
                ) : (
                  <div className="relative w-full h-40 sm:h-50 overflow-hidden rounded-t-xl bg-zinc-800/50">
                    {project.image ? (
                      <Image
                        src={project.image}
                        alt={`${project.title} - Project`}
                        fill
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full bg-zinc-800/80 flex items-center justify-center">
                        <span className="text-zinc-600 text-sm">
                          {project.title}
                        </span>
                      </div>
                    )}
                  </div>
                )}


                {/* Card Content */}
                <div className="px-4 sm:px-6 py-4 sm:py-5 overflow-visible flex flex-col flex-1">
                  {/* Title + links */}
                  <div className="flex justify-between items-start mb-3 sm:mb-3.5">
                    <h3 className="text-base sm:text-lg font-medium text-[#e4e4e4] transition-colors">
                      {project.title}
                    </h3>
                    <div className="flex gap-3">
                      {project.githubUrl && (
                        <ProjectLink
                          href={project.githubUrl}
                          label="View on GitHub"
                        >
                          <GitHubLinkIcon />
                        </ProjectLink>
                      )}
                      {project.liveUrl && (
                        <ProjectLink
                          href={project.liveUrl}
                          label="Visit Website"
                        >
                          <Globe size={20} strokeWidth={2} />
                        </ProjectLink>
                      )}
                    </div>
                  </div>

                  <p 
                    className="text-[#b2b2b2] text-sm leading-relaxed mb-6"
                    dangerouslySetInnerHTML={{ __html: project.description }}
                  />

                  {/* Tech icons */}
                  <div className="flex flex-wrap gap-3 mt-auto items-center">
                    {project.techs.map((tech) => (
                      <ProjectTechIcon
                        key={tech.name}
                        name={tech.name}
                        icon={tech.icon}
                        invert={tech.invert}
                        tooltip={tech.tooltip}
                      />
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <AnimatePresence>
            {activeProject && (
              <ProjectVideoLightbox
                key={activeProject.title}
                project={activeProject}
                triggerRef={triggerRef}
                onClose={() => setActiveProject(null)}
              />
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
