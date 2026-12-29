"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Compass,
  FileText,
  Menu,
  RotateCcw,
  X,
} from "lucide-react";
import {
  PORTFOLIO_SECTION_COUNT,
  PORTFOLIO_SECTIONS,
  getSectionByPath,
} from "@/lib/sections";
import { PERSONAL_INFO } from "@/data/portfolioData";
import { WelcomeScreen } from "./WelcomeScreen";
import { HomeSection } from "@/components/sections/HomeSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { EngineeringSection } from "@/components/sections/EngineeringSection";
import { ContactSection } from "@/components/sections/ContactSection";

const QUICK_NAV_IDS = ["projects", "experience", "skills", "contact"] as const;
const TOTAL_SECTIONS = String(PORTFOLIO_SECTION_COUNT).padStart(2, "0");

export const PortfolioShell: React.FC = () => {
  const pathname = usePathname() || "/";
  const router = useRouter();
  const prefersReducedMotion = useReducedMotion();

  const activeSection = getSectionByPath(pathname);
  const prevIndexRef = useRef<number>(activeSection.index);

  const [direction, setDirection] = useState<number>(1);
  const [menuOpen, setMenuOpen] = useState(false);

  // `null` means "resolve after mount" so SSR and the first client render match.
  const [showWelcome, setShowWelcome] = useState<boolean | null>(() =>
    pathname === "/" ? null : false
  );

  useEffect(() => {
    if (pathname !== "/") {
      setShowWelcome(false);
      return;
    }
    const hasEntered =
      sessionStorage.getItem("mohit_portfolio_entered") === "1";
    setShowWelcome(!hasEntered);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const scrollViewportRef = useRef<HTMLDivElement>(null);
  const touchStartRef = useRef<{ x: number; y: number; valid: boolean }>({
    x: 0,
    y: 0,
    valid: false,
  });

  useEffect(() => {
    if (pathname !== "/") {
      setShowWelcome(false);
      if (typeof window !== "undefined") {
        sessionStorage.setItem("mohit_portfolio_entered", "1");
      }
    }

    const prevIndex = prevIndexRef.current;
    if (activeSection.index !== prevIndex) {
      setDirection(activeSection.index > prevIndex ? 1 : -1);
      prevIndexRef.current = activeSection.index;
    }

    if (scrollViewportRef.current) {
      scrollViewportRef.current.scrollTo({ top: 0, behavior: "auto" });
    }
    setMenuOpen(false);
  }, [pathname, activeSection.index]);

  const handleEnterWorld = useCallback(() => {
    if (typeof window !== "undefined") {
      sessionStorage.setItem("mohit_portfolio_entered", "1");
    }
    setShowWelcome(false);
  }, []);

  const navigateToSection = useCallback(
    (targetPath: string) => {
      const target = getSectionByPath(targetPath);
      if (target.index === activeSection.index) {
        setMenuOpen(false);
        return;
      }
      setDirection(target.index > activeSection.index ? 1 : -1);
      prevIndexRef.current = target.index;
      if (typeof window !== "undefined") {
        sessionStorage.setItem("mohit_portfolio_entered", "1");
      }
      setShowWelcome(false);
      setMenuOpen(false);
      router.push(target.path);
    },
    [activeSection.index, router]
  );

  const goPrevious = useCallback(() => {
    if (activeSection.index > 0) {
      navigateToSection(PORTFOLIO_SECTIONS[activeSection.index - 1].path);
    }
  }, [activeSection.index, navigateToSection]);

  const goNext = useCallback(() => {
    if (activeSection.index < PORTFOLIO_SECTIONS.length - 1) {
      navigateToSection(PORTFOLIO_SECTIONS[activeSection.index + 1].path);
    }
  }, [activeSection.index, navigateToSection]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (showWelcome === true) {
        if (e.key === "Enter") {
          handleEnterWorld();
        }
        return;
      }
      if (showWelcome === null) {
        return;
      }

      if (menuOpen && e.key === "Escape") {
        setMenuOpen(false);
        return;
      }

      if (e.metaKey || e.ctrlKey || e.altKey || e.shiftKey) return;

      const target = e.target as HTMLElement | null;
      if (target) {
        const tag = target.tagName;
        if (
          tag === "INPUT" ||
          tag === "TEXTAREA" ||
          tag === "SELECT" ||
          target.isContentEditable ||
          target.closest("[role='dialog']") ||
          target.closest("[data-no-swipe='true']")
        ) {
          return;
        }
      }

      if (e.key === "ArrowRight") {
        goNext();
      } else if (e.key === "ArrowLeft") {
        goPrevious();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [showWelcome, menuOpen, handleEnterWorld, goNext, goPrevious]);

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (showWelcome !== false || menuOpen) {
      touchStartRef.current = { x: 0, y: 0, valid: false };
      return;
    }

    const target = e.target as HTMLElement | null;
    if (target) {
      const blocked =
        target.closest("[data-no-swipe='true']") ||
        target.closest("[role='dialog']") ||
        ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName);

      if (blocked) {
        touchStartRef.current = { x: 0, y: 0, valid: false };
        return;
      }

      let node: HTMLElement | null = target;
      while (node && node !== scrollViewportRef.current) {
        if (node.scrollWidth > node.clientWidth + 8) {
          touchStartRef.current = { x: 0, y: 0, valid: false };
          return;
        }
        node = node.parentElement;
      }
    }

    const touch = e.touches[0];
    touchStartRef.current = {
      x: touch.clientX,
      y: touch.clientY,
      valid: true,
    };
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!touchStartRef.current.valid) return;
    const touch = e.changedTouches[0];
    const dx = touch.clientX - touchStartRef.current.x;
    const dy = touch.clientY - touchStartRef.current.y;
    touchStartRef.current.valid = false;

    if (Math.abs(dx) > 70 && Math.abs(dx) > Math.abs(dy) * 1.65) {
      if (dx < 0) {
        goNext();
      } else {
        goPrevious();
      }
    }
  };

  const isDarkContact = activeSection.theme === "dark";
  const progressPercent =
    ((activeSection.index + 1) / PORTFOLIO_SECTIONS.length) * 100;

  const prevSection =
    activeSection.index > 0
      ? PORTFOLIO_SECTIONS[activeSection.index - 1]
      : null;
  const nextSection =
    activeSection.index < PORTFOLIO_SECTIONS.length - 1
      ? PORTFOLIO_SECTIONS[activeSection.index + 1]
      : null;

  const renderSection = () => {
    switch (activeSection.id) {
      case "home":
        return <HomeSection onNavigate={navigateToSection} />;
      case "about":
        return <AboutSection />;
      case "experience":
        return <ExperienceSection />;
      case "skills":
        return <SkillsSection onNavigate={navigateToSection} />;
      case "projects":
        return <ProjectsSection />;
      case "engineering":
        return <EngineeringSection />;
      case "contact":
        return <ContactSection />;
      default:
        return <HomeSection onNavigate={navigateToSection} />;
    }
  };

  const slideVariants = {
    enter: (dir: number) =>
      prefersReducedMotion
        ? { opacity: 0 }
        : { x: dir > 0 ? 52 : -52, opacity: 0 },
    center: { x: 0, opacity: 1 },
    exit: (dir: number) =>
      prefersReducedMotion
        ? { opacity: 0 }
        : { x: dir > 0 ? -52 : 52, opacity: 0 },
  };

  return (
    <div
      className={`h-[100dvh] w-screen overflow-hidden flex flex-col transition-colors duration-300 ${activeSection.bgClass}`}
    >
      {/* Welcome Overlay */}
      <AnimatePresence>
        {showWelcome === true && (
          <WelcomeScreen onEnter={handleEnterWorld} />
        )}
      </AnimatePresence>

      {/* Top Persistent Navigation Bar */}
      <header
        className={`relative z-30 h-14 sm:h-16 shrink-0 border-b transition-colors duration-300 ${
          isDarkContact
            ? "bg-slatepanel-deep border-slatepanel-border text-surface"
            : "bg-canvas/95 border-edge text-ink"
        }`}
      >
        <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 flex items-center justify-between gap-3">
          {/* Brand */}
          <button
            type="button"
            onClick={() => navigateToSection("/")}
            className="flex items-center gap-2.5 text-left group focus:outline-none"
          >
            <span
              className={`w-8 h-8 rounded flex items-center justify-center font-mono text-xs font-semibold border transition-colors ${
                isDarkContact
                  ? "bg-slatepanel border-slatepanel-border text-sandgold"
                  : "bg-surface border-edge text-ink group-hover:border-brand group-hover:bg-brand group-hover:text-surface"
              }`}
            >
              {PERSONAL_INFO.monogram}
            </span>
            <div className="flex flex-col leading-tight">
              <span className="text-sm font-bold tracking-tight">
                {PERSONAL_INFO.name}
              </span>
              <span
                className={`font-mono text-[10px] ${
                  isDarkContact ? "text-edge/80" : "text-ink-muted"
                }`}
              >
                Full Stack Developer
              </span>
            </div>
          </button>

          {/* Priority Sections: Projects, Experience, Skills, Contact */}
          <nav
            aria-label="Primary Sections"
            className={`hidden md:flex items-center gap-1 p-1 rounded-md border ${
              isDarkContact
                ? "bg-slatepanel border-slatepanel-border"
                : "bg-surface border-edge"
            }`}
          >
            {QUICK_NAV_IDS.map((id) => {
              const sec = PORTFOLIO_SECTIONS.find((s) => s.id === id);
              if (!sec) return null;
              const active = sec.id === activeSection.id;
              return (
                <button
                  key={sec.id}
                  type="button"
                  onClick={() => navigateToSection(sec.path)}
                  className={`px-3 py-1.5 rounded font-mono text-xs transition-colors ${
                    active
                      ? isDarkContact
                        ? "bg-sandgold text-slatepanel-deep font-semibold"
                        : "bg-brand text-surface font-semibold"
                      : isDarkContact
                        ? "text-edge hover:bg-slatepanel-card hover:text-surface"
                        : "text-ink-muted hover:bg-canvas hover:text-ink"
                  }`}
                >
                  <span className="opacity-65 mr-1">{sec.code}</span>
                  {sec.label}
                </button>
              );
            })}
          </nav>

          {/* Right Controls: Resume + All Sections Menu */}
          <div className="flex items-center gap-2">
            <Link
              href="/resume"
              className={`hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border font-mono text-xs transition-colors ${
                isDarkContact
                  ? "border-slatepanel-border bg-slatepanel hover:border-sandgold text-surface"
                  : "border-edge bg-surface hover:border-brand text-ink"
              }`}
            >
              <FileText
                className={`w-3.5 h-3.5 ${
                  isDarkContact ? "text-sandgold" : "text-brand"
                }`}
              />
              <span>Resume</span>
            </Link>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-label="Open section jump menu"
              className={`inline-flex items-center gap-2 px-3 py-1.5 min-h-[36px] rounded-md border font-mono text-xs transition-colors ${
                isDarkContact
                  ? "border-slatepanel-border bg-slatepanel hover:border-sandgold text-surface"
                  : "border-edge bg-surface hover:border-brand text-ink"
              }`}
            >
              {menuOpen ? (
                <X className="w-4 h-4" />
              ) : (
                <Menu className="w-4 h-4" />
              )}
              <span>Sections</span>
            </button>
          </div>
        </div>
      </header>

      {/* Section Jump Overlay Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-40 bg-ink/55 flex justify-end"
            onClick={() => setMenuOpen(false)}
          >
            <motion.aside
              initial={prefersReducedMotion ? false : { x: 40 }}
              animate={{ x: 0 }}
              exit={prefersReducedMotion ? undefined : { x: 40 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-sm h-full bg-canvas text-ink border-l border-edge p-5 flex flex-col justify-between overflow-y-auto"
              aria-label="All Portfolio Sections"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-edge pb-4">
                  <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-brand">
                    <Compass className="w-4 h-4" />
                    <span>Sections (01–{TOTAL_SECTIONS})</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setMenuOpen(false)}
                    aria-label="Close sections menu"
                    className="p-2 rounded border border-edge bg-surface hover:border-brand"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div className="space-y-1.5">
                  {PORTFOLIO_SECTIONS.map((sec) => {
                    const isActive = sec.id === activeSection.id;
                    return (
                      <button
                        key={sec.id}
                        type="button"
                        onClick={() => navigateToSection(sec.path)}
                        className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-md border font-mono text-xs transition-colors ${
                          isActive
                            ? "bg-brand border-brand text-surface font-semibold"
                            : "bg-surface border-edge text-ink hover:border-brand"
                        }`}
                      >
                        <span className="flex items-center gap-3">
                          <span
                            className={
                              isActive ? "text-sandgold" : "text-brand"
                            }
                          >
                            {sec.code}
                          </span>
                          <span className="font-sans text-sm font-semibold">
                            {sec.label}
                          </span>
                        </span>
                        <span className="text-[10px] opacity-70">
                          {sec.path}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="pt-5 mt-6 border-t border-edge space-y-2.5">
                <Link
                  href="/resume"
                  className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-md border border-edge bg-surface hover:border-brand font-mono text-xs text-ink transition-colors"
                >
                  <FileText className="w-3.5 h-3.5 text-brand" />
                  <span>Open Printable Resume (/resume)</span>
                </Link>

                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    if (pathname !== "/") {
                      router.push("/");
                    }
                    setShowWelcome(true);
                  }}
                  className="w-full flex items-center justify-center gap-2 px-4 py-2 rounded-md border border-edge bg-canvas-alt hover:border-brand font-mono text-[11px] text-ink-muted hover:text-ink"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>Replay Welcome Screen</span>
                </button>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Horizontally-Transitioning Stage with Independent Vertical Scroll */}
      <div
        ref={scrollViewportRef}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className="flex-1 min-h-0 overflow-y-auto overflow-x-hidden relative"
      >
        <AnimatePresence mode="wait" custom={direction} initial={false}>
          <motion.main
            key={activeSection.id}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{
              duration: prefersReducedMotion ? 0.01 : 0.25,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="min-h-full w-full"
          >
            {showWelcome === null ? (
              <div className="min-h-full" aria-hidden="true" />
            ) : (
              renderSection()
            )}
          </motion.main>
        </AnimatePresence>
      </div>

      {/* Bottom Progress Bar, Counter & Prev/Next Bar */}
      <footer
        className={`relative z-30 shrink-0 border-t transition-colors duration-300 ${
          isDarkContact
            ? "bg-slatepanel-deep border-slatepanel-border text-surface"
            : "bg-canvas border-edge text-ink"
        }`}
      >
        {/* Animated Progress Track */}
        <div
          className={`w-full h-[3px] ${
            isDarkContact ? "bg-slatepanel" : "bg-edge"
          }`}
        >
          <motion.div
            className={`h-full ${
              isDarkContact ? "bg-sandgold" : "bg-brand"
            }`}
            initial={false}
            animate={{ width: `${progressPercent}%` }}
            transition={{ duration: 0.3, ease: "easeOut" }}
          />
        </div>

        <div className="max-w-7xl mx-auto h-12 sm:h-14 px-4 sm:px-6 flex items-center justify-between gap-3">
          {/* Prev Button */}
          <button
            type="button"
            onClick={goPrevious}
            disabled={!prevSection}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[34px] rounded border font-mono text-xs transition-colors disabled:opacity-35 disabled:cursor-not-allowed ${
              isDarkContact
                ? "border-slatepanel-border bg-slatepanel hover:border-sandgold text-surface"
                : "border-edge bg-surface hover:border-brand text-ink"
            }`}
          >
            <ChevronLeft className="w-4 h-4" />
            <span className="hidden xs:inline">
              {prevSection ? prevSection.label : "Start"}
            </span>
          </button>

          {/* Center Counter & Section Label */}
          <div className="flex items-center gap-2.5 font-mono text-xs tabular-nums">
            <span
              className={`px-2 py-0.5 rounded font-bold ${
                isDarkContact
                  ? "bg-slatepanel text-sandgold border border-slatepanel-border"
                  : "bg-surface text-brand border border-edge"
              }`}
            >
              {activeSection.code} / {TOTAL_SECTIONS}
            </span>
            <span className="font-semibold hidden sm:inline">
              {activeSection.label}
            </span>
          </div>

          {/* Next Button */}
          <button
            type="button"
            onClick={goNext}
            disabled={!nextSection}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[34px] rounded font-mono text-xs transition-colors disabled:opacity-35 disabled:cursor-not-allowed ${
              nextSection
                ? "bg-brand hover:bg-brand-hover text-surface font-semibold"
                : isDarkContact
                  ? "border border-slatepanel-border bg-slatepanel text-edge/50"
                  : "border border-edge bg-surface text-ink-muted"
            }`}
          >
            <span className="hidden xs:inline">
              {nextSection ? nextSection.label : "End"}
            </span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </footer>
    </div>
  );
};
