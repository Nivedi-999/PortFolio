"use client";

import { AnimatePresence, motion, useReducedMotion, useScroll } from "framer-motion";
import Link from "next/link";
import { useEffect, useMemo, useState, type ReactNode } from "react";

import {
  aboutPoints,
  contacts,
  experience,
  internship,
  navigation,
  paletteCommands,
  projects,
  resumeHighlights,
  skills,
  site,
  typingRoles,
  type Project,
  type SectionId
} from "@/lib/site-data";

type PaletteAction =
  | { kind: "scroll"; id: SectionId }
  | { kind: "link"; href: string };

type PaletteItem = {
  label: string;
  description: string;
  action: PaletteAction;
};

type HeroWordProps = {
  words: readonly string[];
};

function useSectionObserver() {
  const [activeSection, setActiveSection] = useState<SectionId>("home");

  useEffect(() => {
    const sections = navigation.map((entry) => document.getElementById(entry.id)).filter(Boolean);
    if (!sections.length) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible?.target.id) {
          setActiveSection(visible.target.id as SectionId);
        }
      },
      {
        rootMargin: "-30% 0px -55% 0px",
        threshold: [0.12, 0.2, 0.35, 0.6]
      }
    );

    sections.forEach((section) => observer.observe(section as Element));
    return () => observer.disconnect();
  }, []);

  return activeSection;
}

function usePalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen((current) => !current);
      }
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return { open, setOpen, query, setQuery };
}

function scrollToId(id: SectionId) {
  const element = document.getElementById(id);
  element?.scrollIntoView({ behavior: "smooth", block: "start" });
}

function IconButton({
  href,
  label,
  children
}: {
  href: string;
  label: string;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      aria-label={label}
      className="focus-ring inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/80 transition hover:-translate-y-0.5 hover:border-sky-400/40 hover:bg-sky-400/10 hover:text-white"
      target={href.startsWith("http") ? "_blank" : undefined}
      rel={href.startsWith("http") ? "noreferrer" : undefined}
    >
      {children}
    </a>
  );
}

function TypingHero({ words }: HeroWordProps) {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const current = words[index % words.length];
    const typingSpeed = deleting ? 42 : 72;
    const delay = setTimeout(() => {
      if (!deleting) {
        const next = current.slice(0, text.length + 1);
        setText(next);
        if (next === current) {
          setDeleting(true);
          setPhase((value) => value + 1);
        }
        return;
      }

      const next = current.slice(0, Math.max(0, text.length - 1));
      setText(next);
      if (!next) {
        setDeleting(false);
        setIndex((value) => value + 1);
      }
    }, typingSpeed + (phase % 2) * 16);

    return () => clearTimeout(delay);
  }, [deleting, index, phase, text, words]);

  return (
    <span className="inline-flex min-h-[1.4em] items-center rounded-full border border-sky-400/20 bg-white/5 px-4 py-2 text-sm font-medium tracking-[0.24em] text-sky-200 shadow-neon">
      {text}
      <span className="ml-1 inline-block h-4 w-[1px] bg-sky-300/80" aria-hidden="true" />
    </span>
  );
}

function SectionTitle({
  eyebrow,
  title,
  description
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div className="mb-8 max-w-3xl">
      <p className="mb-3 text-xs font-semibold uppercase tracking-[0.45em] text-sky-300/80">
        {eyebrow}
      </p>
      <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">{title}</h2>
      <p className="mt-4 text-sm leading-7 text-white/65 sm:text-base">{description}</p>
    </div>
  );
}

function ChevronIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M9 18l6-6-6-6"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function SparkIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M12 2l1.9 5.8L20 10l-6.1 2.2L12 18l-1.9-5.8L4 10l6.1-2.2L12 2z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function MenuIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

function CloseIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

function DownloadIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M12 3v11m0 0l4-4m-4 4l-4-4M5 19h14"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function MailIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M4 6h16v12H4V6zM4 7l8 6 8-6"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function GithubIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M12 3a9 9 0 00-2.85 17.54c.45.08.62-.19.62-.42v-1.48c-2.5.54-3.03-1.06-3.03-1.06-.41-1.03-1-1.3-1-1.3-.82-.56.06-.55.06-.55.91.06 1.39.94 1.39.94.81 1.4 2.13 1 2.65.77.08-.6.31-1 .56-1.23-2-.23-4.09-1-4.09-4.49 0-.99.35-1.8.94-2.43-.1-.24-.41-1.22.09-2.54 0 0 .76-.24 2.49.93a8.64 8.64 0 014.54 0c1.72-1.17 2.48-.93 2.48-.93.5 1.32.19 2.3.1 2.54.58.63.93 1.44.93 2.43 0 3.5-2.1 4.25-4.11 4.48.32.27.61.81.61 1.64v2.43c0 .24.17.5.63.42A9 9 0 0012 3z"
        fill="currentColor"
      />
    </svg>
  );
}

function LinkedInIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M6.5 8.5V19M6.5 5.5v.2M10.5 19v-5.7c0-1.7 1-3.3 3-3.3s3 1.4 3 3.7V19M18.5 8.5V19"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <rect x="4.5" y="4.5" width="15" height="15" rx="3" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );
}

function PhoneIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M8.5 5.5l2 3.6-1.5 1.4c.8 1.7 2.1 3 3.8 3.8l1.4-1.5 3.6 2c-.4 1.2-1.2 2.2-2.4 2.8-1.2.6-2.6.7-4 .2-2.4-.8-4.8-3.1-6-5.9-.5-1.4-.4-2.8.2-4 .6-1.2 1.6-2 2.9-2.4z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function SecurityIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M12 3l7 3v5c0 4.2-2.9 7.9-7 10-4.1-2.1-7-5.8-7-10V6l7-3z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path d="M9.5 12l1.7 1.7 3.3-3.8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function CodeIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path d="M9 8l-4 4 4 4M15 8l4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function MobileIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <rect x="7" y="3.5" width="10" height="17" rx="2.5" stroke="currentColor" strokeWidth="1.6" />
      <path d="M10 7h4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

function BrainIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M9.5 4.5a2.8 2.8 0 013.4 2.7V8a2.6 2.6 0 013.1 2.5v.4a2.7 2.7 0 011.3 2.3v.1a2.8 2.8 0 01-1.4 2.4V17a2.5 2.5 0 01-2.5 2.5h-5A2.5 2.5 0 016 17v-.9a2.8 2.8 0 01-1.4-2.4v-.1A2.7 2.7 0 015.9 11v-.4A2.6 2.6 0 019 8v-.8a2.8 2.8 0 01.5-2.7z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ToolIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M14.5 6.5a5 5 0 01-6.3 6.3L4.8 16.2a2 2 0 002.8 2.8l3.4-3.4a5 5 0 006.3-6.3l-2.8 2.8-1.6-.5-.5-1.6 2.1-2.1z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ProjectPreview({ project }: { project: Project }) {
  return (
    <div
      className={`relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br ${project.accent} p-4 shadow-neon`}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.18),transparent_28%),radial-gradient(circle_at_bottom_left,rgba(255,255,255,0.08),transparent_20%)]" />
      <div className="relative rounded-2xl border border-white/10 bg-[#070A12]/90 p-4">
        <div className="mb-4 flex items-center justify-between">
          <div className="flex gap-2">
            <span className="h-3 w-3 rounded-full bg-red-400/60" />
            <span className="h-3 w-3 rounded-full bg-amber-400/60" />
            <span className="h-3 w-3 rounded-full bg-emerald-400/60" />
          </div>
          <div className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[10px] uppercase tracking-[0.35em] text-white/45">
            Secure Preview
          </div>
        </div>
        <div className="space-y-3">
          <div className="h-4 w-2/3 rounded-full bg-white/12" />
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-3">
              <div className="mb-2 h-2 w-16 rounded-full bg-sky-400/50" />
              <div className="h-16 rounded-xl bg-gradient-to-br from-sky-500/15 via-white/5 to-transparent" />
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-3">
              <div className="mb-2 h-2 w-20 rounded-full bg-violet-400/50" />
              <div className="space-y-2">
                <div className="h-3 w-full rounded-full bg-white/10" />
                <div className="h-3 w-5/6 rounded-full bg-white/10" />
                <div className="h-3 w-3/4 rounded-full bg-white/10" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ProjectModal({
  project,
  onClose
}: {
  project: Project;
  onClose: () => void;
}) {
  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 px-4 py-6 backdrop-blur-xl"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        className="glass noisy relative w-full max-w-4xl overflow-hidden rounded-[2rem] border border-white/10 shadow-[0_20px_120px_rgba(0,0,0,0.7)]"
        initial={{ y: 24, opacity: 0, scale: 0.98 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        exit={{ y: 20, opacity: 0, scale: 0.98 }}
        transition={{ type: "spring", stiffness: 220, damping: 24 }}
        onClick={(event) => event.stopPropagation()}
      >
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-sky-400/70 to-transparent" />
        <div className="grid gap-0 md:grid-cols-[1.2fr_0.8fr]">
          <div className="p-6 sm:p-8">
            <div className="mb-4 flex items-center justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-[0.35em] text-sky-300/80">Project Detail</p>
                <h3 className="mt-2 text-2xl font-semibold text-white">{project.name}</h3>
              </div>
              <button
                type="button"
                className="focus-ring rounded-full border border-white/10 bg-white/5 p-2 text-white/70 transition hover:bg-white/10"
                onClick={onClose}
                aria-label="Close modal"
              >
                <CloseIcon className="h-4 w-4" />
              </button>
            </div>

            <p className="text-sm leading-7 text-white/70">{project.details}</p>

            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              {project.tech.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-white/10 bg-white/5 px-3 py-2 text-center text-xs font-medium tracking-wide text-white/75"
                >
                  {item}
                </span>
              ))}
            </div>

            <div className="mt-7 space-y-3">
              {project.bullets.map((bullet) => (
                <div key={bullet} className="flex gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                  <span className="mt-1 h-2 w-2 rounded-full bg-sky-400" />
                  <p className="text-sm leading-6 text-white/75">{bullet}</p>
                </div>
              ))}
            </div>

            <div className="mt-7 rounded-2xl border border-white/10 bg-black/20 p-4">
              <p className="text-xs uppercase tracking-[0.3em] text-white/40">Outcome</p>
              <p className="mt-2 text-sm leading-7 text-white/75">{project.outcome}</p>
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <button
                type="button"
                className="focus-ring inline-flex items-center gap-2 rounded-full bg-sky-500/90 px-5 py-3 text-sm font-medium text-white transition hover:bg-sky-400"
                onClick={onClose}
              >
                <SparkIcon className="h-4 w-4" />
                Back to projects
              </button>
              {project.github ? (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="focus-ring inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm font-medium text-white/80 transition hover:border-sky-400/35 hover:bg-sky-400/10 hover:text-white"
                >
                  <GithubIcon className="h-4 w-4" />
                  Open GitHub
                </a>
              ) : null}
            </div>
          </div>

          <div className="border-t border-white/10 bg-white/[0.02] p-6 md:border-l md:border-t-0 md:p-8">
            <ProjectPreview project={project} />
            <div className="mt-6 rounded-3xl border border-white/10 bg-black/30 p-5">
              <p className="text-xs uppercase tracking-[0.3em] text-white/40">Why it matters</p>
              <p className="mt-3 text-sm leading-7 text-white/70">
                This project reinforces a recruiter-friendly mix of product thinking, security awareness, and polished
                execution.
              </p>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

function LoadingScreen() {
  return (
    <motion.div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-[#050507] px-6"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="text-center">
        <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full border border-sky-400/20 bg-white/5 shadow-neon">
          <div className="h-8 w-8 rounded-full border-2 border-sky-400 border-t-transparent animate-spin" />
        </div>
        <p className="text-xs uppercase tracking-[0.45em] text-sky-200/80">Loading secure profile</p>
        <div className="mt-6 h-1 w-64 overflow-hidden rounded-full bg-white/10">
          <div className="h-full w-1/2 rounded-full bg-gradient-to-r from-sky-400 to-violet-400 animate-scan" />
        </div>
      </div>
    </motion.div>
  );
}

export default function PortfolioSite() {
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const activeSection = useSectionObserver();
  const [ready, setReady] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [repoCount, setRepoCount] = useState<string>("--");
  const palette = usePalette();

  useEffect(() => {
    const timer = window.setTimeout(() => setReady(true), 1000);
    return () => window.clearTimeout(timer);
  }, []);

  const commandPalette = useMemo(
    () =>
      paletteCommands.filter((item) => {
        const normalized = palette.query.trim().toLowerCase();
        if (!normalized) {
          return true;
        }
        return `${item.label} ${item.description}`.toLowerCase().includes(normalized);
      }) as PaletteItem[],
    [palette.query]
  );

  useEffect(() => {
    const loadRepoCount = async () => {
      try {
        const response = await fetch("https://api.github.com/users/Nivedi-999");
        if (!response.ok) {
          return;
        }
        const data = (await response.json()) as { public_repos?: number };
        if (typeof data.public_repos === "number") {
          setRepoCount(String(data.public_repos));
        }
      } catch {
        setRepoCount("--");
      }
    };

    void loadRepoCount();
  }, []);

  useEffect(() => {
    document.body.style.overflow = selectedProject || palette.open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [palette.open, selectedProject]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
        setSelectedProject(null);
        palette.setOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [palette]);

  const heroMotion = prefersReducedMotion
    ? { initial: false, animate: false }
    : {
        initial: { opacity: 0, y: 24 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.7, ease: "easeOut" as const }
      };

  const socialLinks = useMemo(
    () => [
      { href: "https://github.com/Nivedi-999", label: "GitHub", icon: <GithubIcon className="h-5 w-5" /> },
      {
        href: "https://linkedin.com/in/your-handle",
        label: "LinkedIn",
        icon: <LinkedInIcon className="h-5 w-5" />
      },
      { href: "mailto:your.email@example.com", label: "Email", icon: <MailIcon className="h-5 w-5" /> }
    ],
    []
  );

  return (
    <AnimatePresence mode="wait">
      {!ready ? <LoadingScreen key="loader" /> : null}
      <motion.div
        key="site"
        className="relative min-h-screen overflow-hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <motion.div
          className="fixed inset-x-0 top-0 z-50 h-1 origin-left bg-gradient-to-r from-sky-400 via-blue-500 to-violet-500"
          style={{ scaleX: scrollYProgress }}
        />

        <div className="pointer-events-none fixed inset-0 overflow-hidden">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:72px_72px] opacity-20" />
          <motion.div
            className="absolute left-[8%] top-[12%] h-56 w-56 rounded-full bg-sky-500/10 blur-3xl"
            animate={
              prefersReducedMotion
                ? undefined
                : { y: [0, 20, 0], x: [0, 16, 0], opacity: [0.4, 0.7, 0.4] }
            }
            transition={{ duration: 10, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
          />
          <motion.div
            className="absolute right-[10%] top-[22%] h-72 w-72 rounded-full bg-violet-500/10 blur-3xl"
            animate={
              prefersReducedMotion
                ? undefined
                : { y: [0, -24, 0], x: [0, -12, 0], opacity: [0.35, 0.65, 0.35] }
            }
            transition={{ duration: 12, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
          />
        </div>

        <header className="sticky top-0 z-40 border-b border-white/5 bg-black/55 backdrop-blur-2xl">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
            <Link href="#home" className="group flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-sky-400/25 bg-white/5 shadow-neon">
                <SecurityIcon className="h-5 w-5 text-sky-300" />
              </div>
              <div>
                <p className="text-sm font-semibold tracking-tight text-white">{site.name}</p>
                <p className="text-[10px] uppercase tracking-[0.35em] text-white/45">Security-first portfolio</p>
              </div>
            </Link>

            <nav className="hidden items-center gap-1 rounded-full border border-white/8 bg-white/5 p-1 lg:flex">
              {navigation.map((entry) => (
                <button
                  key={entry.id}
                  type="button"
                  onClick={() => scrollToId(entry.id)}
                  className={`focus-ring rounded-full px-4 py-2 text-sm transition ${
                    activeSection === entry.id
                      ? "bg-sky-400/15 text-sky-100"
                      : "text-white/60 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  {entry.label}
                </button>
              ))}
            </nav>

            <div className="hidden items-center gap-3 lg:flex">
              {socialLinks.map((item) => (
                <IconButton key={item.label} href={item.href} label={item.label}>
                  {item.icon}
                </IconButton>
              ))}
              <button
                type="button"
                className="focus-ring inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/80 transition hover:border-sky-400/35 hover:bg-sky-400/10 hover:text-white"
                onClick={() => palette.setOpen(true)}
              >
                <SparkIcon className="h-4 w-4" />
                Ctrl+K
              </button>
            </div>

            <button
              type="button"
              className="focus-ring inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/80 lg:hidden"
              onClick={() => setMobileMenuOpen((value) => !value)}
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <CloseIcon className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
            </button>
          </div>

          <AnimatePresence>
            {mobileMenuOpen ? (
              <motion.div
                className="border-t border-white/5 bg-black/90 px-4 py-4 backdrop-blur-xl lg:hidden"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <div className="mx-auto max-w-7xl space-y-2">
                  {navigation.map((entry) => (
                    <button
                      key={entry.id}
                      type="button"
                      className={`focus-ring flex w-full items-center justify-between rounded-2xl border px-4 py-3 text-left text-sm transition ${
                        activeSection === entry.id
                          ? "border-sky-400/30 bg-sky-400/10 text-white"
                          : "border-white/10 bg-white/5 text-white/75"
                      }`}
                      onClick={() => {
                        scrollToId(entry.id);
                        setMobileMenuOpen(false);
                      }}
                    >
                      {entry.label}
                      <ChevronIcon className="h-4 w-4 text-white/45" />
                    </button>
                  ))}
                  <div className="flex gap-3 pt-2">
                    <button
                      type="button"
                      className="focus-ring flex-1 rounded-full border border-white/10 bg-white/5 px-4 py-3 text-sm font-medium text-white/80"
                      onClick={() => palette.setOpen(true)}
                    >
                      Open command palette
                    </button>
                    <Link
                      href="/api/resume"
                      className="focus-ring inline-flex items-center justify-center rounded-full bg-sky-500 px-4 py-3 text-sm font-medium text-white"
                    >
                      Download
                    </Link>
                  </div>
                </div>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </header>

        <main className="relative mx-auto max-w-7xl px-4 pb-24 pt-8 sm:px-6 lg:px-8">
          <motion.section
            id="home"
            className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.03] p-6 shadow-neon sm:p-8 lg:p-10"
            {...heroMotion}
          >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(59,130,246,0.18),transparent_28%),radial-gradient(circle_at_bottom_right,rgba(139,92,246,0.15),transparent_30%)]" />
            <div className="absolute inset-0 text-grid opacity-[0.16]" />
            <div className="relative grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
              <div>
                <TypingHero words={typingRoles} />
                <motion.h1
                  className="mt-5 max-w-4xl text-5xl font-semibold tracking-tight text-white sm:text-6xl lg:text-7xl"
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                  animate={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.15 }}
                >
                  {site.name}
                </motion.h1>
                <p className="mt-5 max-w-2xl text-base leading-8 text-white/68 sm:text-lg">
                  {site.headline}
                </p>
                <p className="mt-4 max-w-2xl text-sm leading-7 text-white/60 sm:text-base">{site.tagline}</p>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <button
                    type="button"
                    className="focus-ring inline-flex items-center justify-center gap-2 rounded-full bg-sky-500 px-6 py-3.5 text-sm font-medium text-white transition hover:bg-sky-400"
                    onClick={() => scrollToId("projects")}
                  >
                    View Projects
                    <ChevronIcon className="h-4 w-4 rotate-90" />
                  </button>
                  <Link
                    href="/api/resume"
                    className="focus-ring inline-flex items-center justify-center gap-2 rounded-full border border-white/10 bg-white/5 px-6 py-3.5 text-sm font-medium text-white/82 transition hover:border-sky-400/30 hover:bg-sky-400/10 hover:text-white"
                  >
                    <DownloadIcon className="h-4 w-4" />
                    Download Resume
                  </Link>
                  <button
                    type="button"
                    className="focus-ring inline-flex items-center justify-center gap-2 rounded-full border border-white/10 bg-white/5 px-6 py-3.5 text-sm font-medium text-white/82 transition hover:border-sky-400/30 hover:bg-sky-400/10 hover:text-white"
                    onClick={() => scrollToId("contact")}
                  >
                    Contact Me
                    <MailIcon className="h-4 w-4" />
                  </button>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-3 text-xs uppercase tracking-[0.3em] text-white/40">
                  <span className="rounded-full border border-white/10 bg-white/5 px-3 py-2">Cybersecurity</span>
                  <span className="rounded-full border border-white/10 bg-white/5 px-3 py-2">Full-Stack</span>
                  <span className="rounded-full border border-white/10 bg-white/5 px-3 py-2">Flutter</span>
                  <span className="rounded-full border border-white/10 bg-white/5 px-3 py-2">AI Security</span>
                </div>
              </div>

              <div className="relative">
                <motion.div
                  className="absolute inset-0 -z-10 rounded-[2rem] bg-gradient-to-br from-sky-500/20 via-transparent to-violet-500/15 blur-2xl"
                  animate={prefersReducedMotion ? undefined : { scale: [1, 1.05, 1], opacity: [0.5, 0.9, 0.5] }}
                  transition={{ duration: 8, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
                />
                <div className="glass noisy relative overflow-hidden rounded-[2rem] border border-white/10 p-5 shadow-[0_16px_80px_rgba(0,0,0,0.55)]">
                  <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-sky-400/60 to-transparent" />
                  <div className="mb-5 flex items-center justify-between">
                    <div>
                      <p className="text-xs uppercase tracking-[0.35em] text-white/40">Security profile</p>
                      <h2 className="mt-2 text-2xl font-semibold text-white">Nivedi Misal</h2>
                    </div>
                    <div className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.3em] text-emerald-200">
                      Available for opportunities
                    </div>
                  </div>

                  <div className="rounded-[1.5rem] border border-white/10 bg-black/25 p-4">
                    <div className="flex items-center justify-between text-xs uppercase tracking-[0.25em] text-white/35">
                      <span>Signal</span>
                      <span>Encrypted</span>
                    </div>
                    <div className="mt-4 space-y-3">
                      <div className="h-3 w-2/3 rounded-full bg-white/12" />
                      <div className="h-3 w-full rounded-full bg-white/12" />
                      <div className="h-3 w-5/6 rounded-full bg-white/12" />
                    </div>
                    <div className="mt-5 grid grid-cols-2 gap-3">
                      <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                        <p className="text-xs uppercase tracking-[0.25em] text-white/35">Focus</p>
                        <p className="mt-2 text-sm text-white/80">Defense, automation, and clean UX.</p>
                      </div>
                      <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                        <p className="text-xs uppercase tracking-[0.25em] text-white/35">Stack</p>
                        <p className="mt-2 text-sm text-white/80">React, Flutter, Python, Node.</p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-5 grid grid-cols-3 gap-3">
                    {["Secure UI", "Threat Intel", "AI Workflows"].map((item) => (
                      <div key={item} className="rounded-2xl border border-white/10 bg-white/5 px-3 py-4 text-center">
                        <div className="mx-auto mb-2 h-8 w-8 rounded-full border border-sky-400/20 bg-sky-400/10" />
                        <p className="text-xs uppercase tracking-[0.24em] text-white/55">{item}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.section>

          <section id="about" className="pt-24">
            <SectionTitle
              eyebrow="About"
              title="A security-minded engineer with product instincts."
              description={site.summary}
            />
            <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
              <div className="glass noisy rounded-[2rem] border border-white/10 p-6 sm:p-8">
                <div className="space-y-4">
                  {aboutPoints.map((point) => (
                    <div key={point} className="flex gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                      <span className="mt-1 h-2.5 w-2.5 rounded-full bg-sky-400" />
                      <p className="text-sm leading-7 text-white/72">{point}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="glass noisy rounded-[2rem] border border-white/10 p-6 sm:p-8">
                <p className="text-xs uppercase tracking-[0.4em] text-sky-300/80">Internship</p>
                <h3 className="mt-3 text-2xl font-semibold text-white">{internship.company}</h3>
                <p className="mt-2 text-sm text-sky-200/80">
                  {internship.role} • {internship.period}
                </p>
                <div className="mt-5 space-y-3">
                  {internship.highlights.map((highlight) => (
                    <div key={highlight} className="rounded-2xl border border-white/10 bg-black/20 p-4">
                      <p className="text-sm leading-7 text-white/72">{highlight}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <section id="skills" className="pt-24">
            <SectionTitle
              eyebrow="Skills"
              title="Categorized capabilities for modern security and software delivery."
              description="A recruiter-friendly snapshot of the tools and domains that sit at the center of Nivedi's engineering toolkit."
            />
            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {skills.map((skillGroup, index) => {
                const icons = [<CodeIcon key="code" />, <ToolIcon key="tool" />, <MobileIcon key="mobile" />, <BrainIcon key="brain" />, <SecurityIcon key="security" />, <SparkIcon key="spark" />];
                const Icon = icons[index];
                return (
                  <div key={skillGroup.category} className="glass noisy rounded-[1.75rem] border border-white/10 p-6">
                    <div className="flex items-center gap-3">
                      <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-sky-400/20 bg-sky-400/10 text-sky-200">
                        {Icon}
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-white">{skillGroup.category}</h3>
                        <p className="text-xs uppercase tracking-[0.25em] text-white/35">Core stack</p>
                      </div>
                    </div>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {skillGroup.items.map((item) => (
                        <span
                          key={item}
                          className="rounded-full border border-white/10 bg-white/5 px-3 py-2 text-xs font-medium text-white/78"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          <section id="projects" className="pt-24">
            <SectionTitle
              eyebrow="Projects"
              title="Premium project cards with motion, depth, and detail."
              description="Each project opens into a focused modal with deeper context, keeping the initial layout crisp while still giving reviewers room to explore."
            />
            <div className="grid gap-6 lg:grid-cols-2">
              {projects.map((project, index) => (
                <motion.button
                  key={project.name}
                  type="button"
                  className="group text-left focus-ring"
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                  whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.5, delay: index * 0.06 }}
                  onClick={() => setSelectedProject(project)}
                >
                  <div className="glass noisy h-full overflow-hidden rounded-[2rem] border border-white/10 p-5 transition duration-300 group-hover:-translate-y-1 group-hover:border-sky-400/25 group-hover:shadow-[0_22px_90px_rgba(0,0,0,0.55)]">
                    <ProjectPreview project={project} />
                    <div className="mt-5">
                      <div className="flex items-center justify-between gap-3">
                        <h3 className="text-xl font-semibold text-white">{project.name}</h3>
                        <ChevronIcon className="h-5 w-5 text-white/35 transition group-hover:text-sky-300" />
                      </div>
                      <p className="mt-3 text-sm leading-7 text-white/68">{project.description}</p>
                    </div>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.tech.map((item) => (
                        <span
                          key={item}
                          className="rounded-full border border-white/10 bg-white/5 px-3 py-2 text-[11px] font-medium uppercase tracking-[0.22em] text-white/65"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.button>
              ))}
            </div>
          </section>

          <section id="github" className="pt-24">
            <SectionTitle
              eyebrow="GitHub"
              title="Live GitHub signals that help recruiters validate momentum."
              description="The section combines external stat cards with a live repo count fetch so the page stays informative even before a recruiter opens the code."
            />
            <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
              <div className="glass noisy rounded-[2rem] border border-white/10 p-5">
                <div className="mb-4 flex items-center justify-between">
                  <div>
                    <p className="text-xs uppercase tracking-[0.4em] text-white/35">Contribution graph</p>
                    <h3 className="mt-2 text-xl font-semibold text-white">GitHub activity</h3>
                  </div>
                  <Link
                    href="https://github.com/Nivedi-999"
                    target="_blank"
                    rel="noreferrer"
                    className="focus-ring rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/75 transition hover:border-sky-400/30 hover:bg-sky-400/10 hover:text-white"
                  >
                    Open profile
                  </Link>
                </div>
                <div className="grid gap-4 md:grid-cols-2">
                  <img
                    src={`https://ghchart.rshah.org/Nivedi-999`}
                    alt="GitHub contribution graph"
                    className="w-full rounded-3xl border border-white/10 bg-black/30 p-3"
                    loading="lazy"
                  />
                  <div className="grid gap-4">
                    <img
                      src={`https://github-readme-stats.vercel.app/api/top-langs/?username=Nivedi-999&layout=compact&hide_border=true&theme=transparent&title_color=E6F0FF&text_color=CBD5E1`}
                      alt="Top languages"
                      className="w-full rounded-3xl border border-white/10 bg-black/30 p-3"
                      loading="lazy"
                    />
                    <img
                      src={`https://streak-stats.demolab.com/?user=Nivedi-999&theme=transparent&hide_border=true&stroke=1E293B&ring=38BDF8&fire=8B5CF6&currStreakLabel=E2E8F0`}
                      alt="GitHub streak"
                      className="w-full rounded-3xl border border-white/10 bg-black/30 p-3"
                      loading="lazy"
                    />
                  </div>
                </div>
              </div>

              <div className="grid gap-5">
                <div className="glass noisy rounded-[2rem] border border-white/10 p-6">
                  <p className="text-xs uppercase tracking-[0.4em] text-white/35">Total repositories</p>
                  <p className="mt-3 text-5xl font-semibold text-white">{repoCount}</p>
                  <p className="mt-3 text-sm leading-7 text-white/65">
                    Pulled live from the public GitHub profile endpoint for <span className="text-white">{site.githubUsername}</span>.
                  </p>
                </div>
                <div className="glass noisy rounded-[2rem] border border-white/10 p-6">
                  <p className="text-xs uppercase tracking-[0.4em] text-white/35">Profile emphasis</p>
                  <div className="mt-5 space-y-3">
                    {[
                      "Secure tooling and developer experience",
                      "Polished product surfaces with trustworthy UX",
                      "Security research translated into usable interfaces"
                    ].map((item) => (
                      <div key={item} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                        <span className="h-2.5 w-2.5 rounded-full bg-violet-400" />
                        <p className="text-sm text-white/72">{item}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section id="experience" className="pt-24">
            <SectionTitle
              eyebrow="Experience"
              title="Timeline anchored by hands-on security work."
              description="The internship section is intentionally concise and recruiter-friendly, making the signal clear in a single glance."
            />
            <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.03] p-6 sm:p-8">
              <div className="absolute left-8 top-8 h-full w-px bg-gradient-to-b from-sky-400/60 via-white/15 to-transparent" />
              <div className="relative pl-10">
                <div className="absolute left-[11px] top-3 h-5 w-5 rounded-full border border-sky-400/40 bg-sky-400/20 shadow-neon" />
                <p className="text-xs uppercase tracking-[0.4em] text-white/35">{experience.period}</p>
                <h3 className="mt-3 text-2xl font-semibold text-white">{experience.company}</h3>
                <p className="mt-2 text-sm text-sky-200/80">{experience.role}</p>
                <p className="mt-4 max-w-3xl text-sm leading-7 text-white/66">{experience.description}</p>
                <div className="mt-6 grid gap-3">
                  {experience.bullets.map((item) => (
                    <div key={item} className="rounded-2xl border border-white/10 bg-black/20 p-4">
                      <p className="text-sm leading-7 text-white/72">{item}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <section id="resume" className="pt-24">
            <SectionTitle
              eyebrow="Resume"
              title="A modern preview card with real download and view actions."
              description="This section gives recruiters a quick overview while making the full resume accessible in one click."
            />
            <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
              <div className="glass noisy rounded-[2rem] border border-white/10 p-6 sm:p-8">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs uppercase tracking-[0.35em] text-white/35">Resume preview</p>
                    <h3 className="mt-2 text-2xl font-semibold text-white">Nivedi Misal</h3>
                  </div>
                  <div className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 text-[10px] uppercase tracking-[0.3em] text-emerald-200">
                    Updated
                  </div>
                </div>
                <div className="mt-6 space-y-3 rounded-[1.5rem] border border-white/10 bg-black/20 p-5">
                  {resumeHighlights.map((item) => (
                    <div key={item} className="flex gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                      <span className="mt-1 h-2 w-2 rounded-full bg-sky-400" />
                      <p className="text-sm leading-7 text-white/72">{item}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                  <Link
                    href="/api/resume"
                    className="focus-ring inline-flex items-center justify-center gap-2 rounded-full bg-sky-500 px-5 py-3 text-sm font-medium text-white transition hover:bg-sky-400"
                  >
                    <DownloadIcon className="h-4 w-4" />
                    Download Resume
                  </Link>
                  <Link
                    href="/resume"
                    className="focus-ring inline-flex items-center justify-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm font-medium text-white/80 transition hover:border-sky-400/30 hover:bg-sky-400/10 hover:text-white"
                  >
                    <ChevronIcon className="h-4 w-4 rotate-90" />
                    View Resume
                  </Link>
                </div>
              </div>

              <div className="glass noisy rounded-[2rem] border border-white/10 p-6 sm:p-8">
                <p className="text-xs uppercase tracking-[0.35em] text-white/35">Printable snapshot</p>
                <div className="mt-5 grid gap-4 rounded-[1.8rem] border border-white/10 bg-[#06070b] p-5">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="text-2xl font-semibold text-white">{site.name}</h3>
                      <p className="mt-1 text-sm text-white/60">{site.headline}</p>
                    </div>
                    <div className="rounded-full border border-sky-400/20 bg-sky-400/10 px-3 py-1 text-[10px] uppercase tracking-[0.3em] text-sky-100">
                      PDF-ready
                    </div>
                  </div>
                  <div className="space-y-3 text-sm leading-7 text-white/70">
                    <p>Cybersecurity, full-stack development, Flutter, and AI-driven security tooling.</p>
                    <p>Internship: DeepCytes Cyber Labs, UK (Remote) - Cybersecurity Intern.</p>
                    <p>Available for freelance work, internships, and cybersecurity-focused product collaborations.</p>
                  </div>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {[
                      "Secure application design",
                      "Security tooling and automation",
                      "Modern frontend delivery",
                      "Threat analysis workflows"
                    ].map((item) => (
                      <div key={item} className="rounded-2xl border border-white/10 bg-white/[0.03] p-3 text-sm text-white/70">
                        {item}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section id="contact" className="pt-24">
            <SectionTitle
              eyebrow="Contact"
              title="Clear contact paths for recruiters and clients."
              description="The contact cards stay lightweight while still giving enough context for fast outreach."
            />
            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
              {contacts.map((contact) => {
                const iconMap: Record<string, ReactNode> = {
                  Email: <MailIcon className="h-5 w-5" />,
                  LinkedIn: <LinkedInIcon className="h-5 w-5" />,
                  GitHub: <GithubIcon className="h-5 w-5" />,
                  Phone: <PhoneIcon className="h-5 w-5" />
                };

                return (
                  <a
                    key={contact.label}
                    href={contact.href}
                    className="glass noisy focus-ring group rounded-[1.75rem] border border-white/10 p-6 transition hover:-translate-y-1 hover:border-sky-400/25 hover:shadow-[0_20px_90px_rgba(0,0,0,0.5)]"
                    target={contact.href.startsWith("http") ? "_blank" : undefined}
                    rel={contact.href.startsWith("http") ? "noreferrer" : undefined}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-sky-400/20 bg-sky-400/10 text-sky-200">
                        {iconMap[contact.label]}
                      </div>
                      <ChevronIcon className="h-5 w-5 text-white/30 transition group-hover:text-sky-300" />
                    </div>
                    <p className="mt-5 text-xs uppercase tracking-[0.35em] text-white/35">{contact.label}</p>
                    <p className="mt-2 break-words text-sm text-white/75">{contact.value}</p>
                  </a>
                );
              })}
            </div>
          </section>
        </main>

        <footer className="border-t border-white/5 bg-black/50">
          <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-8 text-center sm:px-6 lg:px-8">
            <p className="text-sm text-white/55">Built by Nivedi Misal</p>
            <div className="flex flex-wrap items-center justify-center gap-3 text-xs uppercase tracking-[0.3em] text-white/35">
              <span>Dark theme only</span>
              <span>Accessible</span>
              <span>SEO optimized</span>
              <span>Performance aware</span>
            </div>
          </div>
        </footer>

        <AnimatePresence>
          {selectedProject ? <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} /> : null}
        </AnimatePresence>

        <AnimatePresence>
          {palette.open ? (
            <motion.div
              className="fixed inset-0 z-[70] flex items-start justify-center bg-black/75 px-4 py-8 backdrop-blur-xl sm:py-16"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => palette.setOpen(false)}
            >
              <motion.div
                className="glass noisy w-full max-w-2xl overflow-hidden rounded-[2rem] border border-white/10 shadow-[0_20px_100px_rgba(0,0,0,0.7)]"
                initial={{ y: -20, opacity: 0, scale: 0.98 }}
                animate={{ y: 0, opacity: 1, scale: 1 }}
                exit={{ y: -12, opacity: 0, scale: 0.98 }}
                transition={{ type: "spring", stiffness: 220, damping: 24 }}
                onClick={(event) => event.stopPropagation()}
              >
                <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
                  <div>
                    <p className="text-xs uppercase tracking-[0.35em] text-white/40">Command palette</p>
                    <p className="mt-1 text-sm text-white/65">Navigate sections or open useful actions.</p>
                  </div>
                  <button
                    type="button"
                    className="focus-ring rounded-full border border-white/10 bg-white/5 p-2 text-white/65"
                    onClick={() => palette.setOpen(false)}
                    aria-label="Close command palette"
                  >
                    <CloseIcon className="h-4 w-4" />
                  </button>
                </div>
                <div className="p-5">
                  <input
                    autoFocus
                    value={palette.query}
                    onChange={(event) => palette.setQuery(event.target.value)}
                    placeholder="Type to search sections, resume, or links..."
                    className="focus-ring w-full rounded-2xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-white placeholder:text-white/30"
                  />
                  <div className="mt-4 max-h-80 space-y-2 overflow-auto pr-1">
                    {commandPalette.map((item) => (
                      <button
                        key={item.label}
                        type="button"
                        className="focus-ring flex w-full items-start justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 text-left transition hover:border-sky-400/25 hover:bg-sky-400/10"
                        onClick={() => {
                          palette.setOpen(false);
                          palette.setQuery("");
                          if (item.action.kind === "scroll") {
                            scrollToId(item.action.id);
                            return;
                          }

                          if (item.action.href.startsWith("http")) {
                            window.open(item.action.href, "_blank", "noreferrer");
                            return;
                          }

                          window.location.href = item.action.href;
                        }}
                      >
                        <div>
                          <p className="text-sm font-medium text-white">{item.label}</p>
                          <p className="mt-1 text-xs text-white/50">{item.description}</p>
                        </div>
                        <span className="rounded-full border border-white/10 bg-black/20 px-2 py-1 text-[10px] uppercase tracking-[0.25em] text-white/40">
                          Enter
                        </span>
                      </button>
                    ))}
                    {!commandPalette.length ? (
                      <div className="rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-6 text-sm text-white/55">
                        No matching commands. Try a section name like "projects" or "resume".
                      </div>
                    ) : null}
                  </div>
                </div>
              </motion.div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </motion.div>
    </AnimatePresence>
  );
}
