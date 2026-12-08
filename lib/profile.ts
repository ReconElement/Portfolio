// ==========================================
// SITE DATA ENTRY POINT
// ==========================================
// Server-only: app/page.tsx imports this and hands each client component the
// slice it needs as props. ./data is guarded with "server-only".
//
// The site is a static export served under a base path on GitHub Pages
// (NEXT_PUBLIC_BASE_PATH, e.g. "/Portfolio"). Plain string asset paths in
// the data are not rewritten by Next, so every "/icons/…", "/images/…",
// "/videos/…" and "/documents/…" string is prefixed here, once.

import * as raw from "./data";

export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://omkarpanda.com";

const ASSET = /^\/(icons|images|videos|documents)\//;

function withBase<T>(value: T): T {
  if (typeof value === "string") {
    return (ASSET.test(value) ? `${basePath}${value}` : value) as T;
  }
  if (Array.isArray(value)) return value.map(withBase) as T;
  if (value && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value).map(([k, v]) => [k, withBase(v)])
    ) as T;
  }
  return value;
}

export const personalInfo = withBase(raw.personalInfo);
export const navLinks = raw.navLinks;
export const techStack = withBase(raw.techStack);
export const projects = withBase(raw.projects);
export const experiences = withBase(raw.experiences);

export type {
  PersonalInfo,
  NavLink,
  TechItem,
  Project,
  ProjectTech,
  Experience,
} from "./data";
