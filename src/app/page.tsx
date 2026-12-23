"use client";

import { useEffect, useState } from "react";
import { LanguageProvider } from "@/context/LanguageContext";
import { KineticField } from "@/components/KineticField";
import { Navbar } from "@/components/Navbar";
import { CommandPalette } from "@/components/CommandPalette";
import { Hero } from "@/components/Hero";
import { ProfileSection } from "@/components/ProfileSection";
import { ExperienceSection } from "@/components/ExperienceSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { ContactSection } from "@/components/ContactSection";

export default function Home() {
  const [commandOpen, setCommandOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <LanguageProvider>
      <div className="relative min-h-screen bg-[#09090b] text-[#f4f4f5]">
        <KineticField />
        <Navbar onOpenCommand={() => setCommandOpen(true)} />
        <main>
          <Hero />
          <ProfileSection />
          <ExperienceSection />
          <ProjectsSection />
          <ContactSection />
        </main>
        <CommandPalette
          open={commandOpen}
          onClose={() => setCommandOpen(false)}
        />
      </div>
    </LanguageProvider>
  );
}
