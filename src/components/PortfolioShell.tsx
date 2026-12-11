"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { PROJECTS, ProjectItem } from "@/data/portfolio";
import { AskAiDrawer } from "./AskAiDrawer";
import { ContactFooter } from "./ContactFooter";
import { CustomCursor } from "./CustomCursor";
import { EditorialHero } from "./EditorialHero";
import { HowIWorkPinned } from "./HowIWorkPinned";
import { KeyboardSkillsSection } from "./KeyboardSkillsSection";
import { MouseSpotlight } from "./MouseSpotlight";
import { Navbar } from "./Navbar";
import { NeuralNetworkCanvas } from "./NeuralNetworkCanvas";
import { PathTimelineSection } from "./PathTimelineSection";
import { ProjectCaseModal } from "./ProjectCaseModal";
import { ResumeModal } from "./ResumeModal";
import { ShippedCreamSection } from "./ShippedCreamSection";

gsap.registerPlugin(ScrollTrigger);

export function PortfolioShell() {
  const [askOpen, setAskOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reducedMotion) return;

    const lenis = new Lenis({
      duration: 1.15,
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    lenis.on("scroll", ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      lenisRef.current = null;
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  // Pause background Lenis scrolling whenever any drawer or modal is open
  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;
    if (askOpen || resumeOpen || selectedProject) {
      lenis.stop();
    } else {
      lenis.start();
    }
  }, [askOpen, resumeOpen, selectedProject]);

  const handleOpenProjectById = (projectId: string) => {
    const found = PROJECTS.find((p) => p.id === projectId) ?? null;
    if (found) setSelectedProject(found);
  };

  return (
    <div className="relative min-h-screen bg-[#111111] text-[#f4efe6]">
      <div className="no-print">
        <div className="bg-editorial-grid pointer-events-none fixed inset-0 opacity-60" />
        <NeuralNetworkCanvas />
        <MouseSpotlight />
        <CustomCursor />

        <Navbar onOpenAsk={() => setAskOpen(true)} />

        <main className="relative z-20">
          <EditorialHero
            onOpenAsk={() => setAskOpen(true)}
            onOpenResume={() => setResumeOpen(true)}
          />
          <HowIWorkPinned />
          <div className="relative">
            <KeyboardSkillsSection />
            <ShippedCreamSection onSelectProject={setSelectedProject} />
          </div>
          <PathTimelineSection />
        </main>

        <ContactFooter
          onOpenAsk={() => setAskOpen(true)}
          onOpenResume={() => setResumeOpen(true)}
        />
      </div>

      {/* Modals rendered at root level so they cleanly overlay Navbar */}
      <ProjectCaseModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
      <AskAiDrawer
        open={askOpen}
        onClose={() => setAskOpen(false)}
        onOpenProject={handleOpenProjectById}
        onOpenResume={() => setResumeOpen(true)}
      />
      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </div>
  );
}
