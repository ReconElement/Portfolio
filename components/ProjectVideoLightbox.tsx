"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
  type RefObject,
} from "react";
import { createPortal } from "react-dom";
import { motion, useReducedMotion } from "framer-motion";
import { X } from "lucide-react";
import type { Project } from "@/lib/profile";

/* ─────────────────────────────────────────────────────────
 * ANIMATION STORYBOARD — Video lightbox
 *
 *    0ms   backdrop fades in (dim + blur)
 *    0ms   card thumbnail grows into centered panel
 *          (shared layoutId, video stays object-cover)
 *  420ms   panel settles → video swaps to object-contain,
 *          native controls appear
 *
 * Exit:
 *    0ms   controls hidden, video back to object-cover
 *    0ms   panel shrinks back into its card, backdrop fades
 * ───────────────────────────────────────────────────────── */

// Same expand/collapse curve as Experience.tsx's accordion.
const EXPAND_EASE: [number, number, number, number] = [0.4, 0, 0.2, 1];
const TIMING = {
  expand: 0.42,
  backdropIn: 0.25,
  backdropOut: 0.2,
};

// Single source of truth for the layoutId shared by a card's video
// thumbnail and its expanded panel.
export function projectVideoLayoutId(title: string) {
  return `project-video-${title}`;
}

export default function ProjectVideoLightbox({
  project,
  triggerRef,
  onClose,
}: {
  project: Project;
  triggerRef: RefObject<HTMLButtonElement | null>;
  onClose: () => void;
}) {
  const panelRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const closingRef = useRef(false);
  const reduceMotion = useReducedMotion();
  // object-fit can't be interpolated, so the video keeps the thumbnail's
  // object-cover crop while the panel grows/shrinks, and only shows the
  // full letterboxed frame once expansion has settled.
  const [settled, setSettled] = useState(false);

  const handleClose = useCallback(() => {
    closingRef.current = true;
    setSettled(false);
    onClose();
  }, [onClose]);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();
    const trigger = triggerRef.current;
    return () => {
      document.body.style.overflow = prevOverflow;
      trigger?.focus();
    };
  }, [triggerRef]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleClose();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [handleClose]);

  const trapFocus = (e: ReactKeyboardEvent<HTMLDivElement>) => {
    if (e.key !== "Tab" || !panelRef.current) return;
    const focusables = panelRef.current.querySelectorAll<HTMLElement>(
      "video[controls], button"
    );
    if (focusables.length === 0) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  };

  if (!project.video) return null;

  return createPortal(
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-8"
      onKeyDown={trapFocus}
    >
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{
          opacity: 0,
          transition: { duration: reduceMotion ? 0 : TIMING.backdropOut },
        }}
        transition={{ duration: reduceMotion ? 0 : TIMING.backdropIn }}
        className="absolute inset-0 bg-black/70 backdrop-blur-md"
        onClick={handleClose}
      />

      <motion.div
        ref={panelRef}
        layoutId={projectVideoLayoutId(project.title)}
        role="dialog"
        aria-modal="true"
        aria-label={`${project.title} video`}
        onLayoutAnimationComplete={() => {
          if (!closingRef.current) setSettled(true);
        }}
        transition={
          reduceMotion
            ? { duration: 0 }
            : { duration: TIMING.expand, ease: EXPAND_EASE }
        }
        className="relative w-full max-w-4xl aspect-video max-h-[85dvh] overflow-hidden rounded-2xl border border-zinc-800/60 bg-black shadow-2xl"
      >
        <video
          src={project.video}
          poster={project.image}
          title={project.title}
          muted
          loop
          playsInline
          autoPlay
          controls={settled}
          className={`w-full h-full ${settled ? "object-contain" : "object-cover"}`}
        />
        <button
          ref={closeButtonRef}
          type="button"
          onClick={handleClose}
          aria-label="Close video"
          className="absolute top-3 right-3 z-10 p-2.5 rounded-lg bg-black/50 text-zinc-400 hover:text-zinc-200 hover:bg-black/70 transition-colors ease-out cursor-pointer focus-visible:outline-2 focus-visible:outline-zinc-500"
        >
          <X size={20} strokeWidth={2} />
        </button>
      </motion.div>
    </div>,
    document.body
  );
}
