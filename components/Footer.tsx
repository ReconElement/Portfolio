"use client";

import { useState } from "react";
import { Mail, Check } from "lucide-react";
import type { PersonalInfo } from "@/lib/profile";
import GitHubAccounts from "@/components/GitHubAccounts";

function TwitterIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="currentColor"
    >
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

function GithubIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="currentColor"
    >
      <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.45-1.15-1.11-1.46-1.11-1.46-.9-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="currentColor"
    >
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

const tip =
  "absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 bg-zinc-800 text-white text-[10px] rounded whitespace-nowrap transition-all duration-300 pointer-events-none";

function DisabledIcon({ children }: { children: React.ReactNode }) {
  return (
    <button disabled aria-disabled="true" className="text-zinc-700 cursor-not-allowed relative group/off">
      {children}
      <span className={`${tip} opacity-0 translate-y-2 group-hover/off:opacity-100 group-hover/off:translate-y-0`}>
        Unavailable
      </span>
    </button>
  );
}

export default function Footer({ personalInfo }: { personalInfo: PersonalInfo }) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personalInfo.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <footer className="w-full max-w-3xl mx-auto border-t border-zinc-800/40 mt-16 pb-8 pt-6">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 px-6 lg:px-0">
        <div className="flex items-center text-[13px] font-(--font-jetbrains-mono) text-zinc-500 whitespace-nowrap">
          <span>&copy; {new Date().getFullYear()} {personalInfo.name}.</span>
        </div>

        <div className="flex items-center gap-5 text-zinc-500">
          <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-zinc-300 transition-colors">
            <LinkedInIcon />
          </a>
          {personalInfo.twitter ? (
            <a href={personalInfo.twitter} target="_blank" rel="noopener noreferrer" className="hover:text-zinc-300 transition-colors">
              <TwitterIcon />
            </a>
          ) : (
            <DisabledIcon>
              <TwitterIcon />
            </DisabledIcon>
          )}
          {personalInfo.email ? (
            <button
              onClick={handleCopyEmail}
              className="hover:text-zinc-300 transition-colors relative group/footer-mail"
            >
              {copied ? (
                <Check size={16} className="text-green-500 animate-in zoom-in duration-300" />
              ) : (
                <Mail size={16} />
              )}
              <span className={`${tip} ${
                copied ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2 group-hover/footer-mail:opacity-100 group-hover/footer-mail:translate-y-0"
              }`}>
                {copied ? "Copied!" : "Copy Email"}
              </span>
            </button>
          ) : (
            <DisabledIcon>
              <Mail size={16} />
            </DisabledIcon>
          )}
          <GitHubAccounts
            accounts={personalInfo.githubAccounts}
            buttonClassName="hover:text-zinc-300 transition-colors cursor-pointer"
            placement="above"
          >
            <GithubIcon />
          </GitHubAccounts>
        </div>
      </div>
    </footer>
  );
}
