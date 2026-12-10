"use client";

import { useEffect, useRef, useState } from "react";

export type GitHubAccount = { username: string; label: string; href: string };

/*
 * The GitHub icon as a two-account menu. It opens on hover and on keyboard
 * focus, and toggles on tap/click for touch screens; Escape or a click
 * elsewhere closes it. `placement` puts the menu above (footer) or below
 * (header) the icon.
 */
export default function GitHubAccounts({
  accounts,
  children,
  buttonClassName,
  placement = "below",
}: {
  accounts: GitHubAccount[];
  children: React.ReactNode;
  buttonClassName: string;
  placement?: "above" | "below";
}) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  // The padding on the positioned wrapper bridges the gap between icon and
  // menu, so moving the pointer onto the menu doesn't close it.
  const position =
    placement === "above" ? "bottom-full pb-2" : "top-full pt-2";
  const shown = open
    ? "visible opacity-100 translate-y-0"
    : "invisible opacity-0 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100";

  return (
    <div ref={root} className="relative inline-flex group">
      <button
        type="button"
        className={buttonClassName}
        aria-label="GitHub accounts"
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
      >
        {children}
      </button>
      <div
        className={`absolute left-1/2 -translate-x-1/2 ${position} z-50 transition-all duration-150 ease-out ${shown}`}
      >
        <div
          role="menu"
          className="min-w-56 rounded-xl border border-zinc-800 bg-zinc-900/95 backdrop-blur-md p-1.5 shadow-xl"
        >
          {accounts.map((a) => (
            <a
              key={a.username}
              role="menuitem"
              href={a.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col rounded-lg px-3 py-2 text-left hover:bg-zinc-800/80 focus:bg-zinc-800/80 focus:outline-none transition-colors"
            >
              <span className="text-sm text-zinc-200">@{a.username}</span>
              <span className="text-[11px] text-zinc-500">{a.label}</span>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
