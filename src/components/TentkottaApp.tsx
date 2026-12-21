"use client";

import React, { useState } from "react";
import { ProjectorIntro } from "./ProjectorIntro";
import { ReelProgressBar } from "./ReelProgressBar";
import { Navbar } from "./Navbar";
import { HeroSection } from "./HeroSection";
import { FilmStripDivider } from "./CinemaElements";
import { AboutSection } from "./AboutSection";
import { Edition2026Section } from "./Edition2026Section";
import { Edition2027Section } from "./Edition2027Section";
import { AudienceSection } from "./AudienceSection";
import { SponsorshipSection } from "./SponsorshipSection";
import { BrandVisibilitySection } from "./BrandVisibilitySection";
import { CoreTeamSection } from "./CoreTeamSection";
import { GallerySection } from "./GallerySection";
import { ContactSection } from "./ContactSection";
import { Footer } from "./Footer";

export function TentkottaApp() {
  const [selectedTier, setSelectedTier] = useState<string | null>(null);

  return (
    <>
      <ReelProgressBar />
      <ProjectorIntro />
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <FilmStripDivider label="REEL 01 · VIBRANCE 2026 ARCHIVE" variant="dark" />
        <Edition2026Section />
        <FilmStripDivider label="REEL 02 · COMING IN 2027" variant="burgundy" />
        <Edition2027Section />
        <AudienceSection />
        <FilmStripDivider label="PARTNERSHIP PASSES · BOX OFFICE" variant="burgundy" />
        <SponsorshipSection onSelectTier={setSelectedTier} />
        <BrandVisibilitySection />
        <CoreTeamSection />
        <FilmStripDivider label="DARKROOM · CONTACT SHEET" variant="dark" />
        <GallerySection />
        <ContactSection preselectedTier={selectedTier} />
      </main>
      <Footer />
    </>
  );
}
