import React from "react";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { KeyAchievements } from "./components/KeyAchievements";
import { CoreCompetencies } from "./components/CoreCompetencies";
import { ProjectsShowcase } from "./components/ProjectsShowcase";
import { ExperienceTimeline } from "./components/ExperienceTimeline";
import { EducationAndMore } from "./components/EducationAndMore";
import { ContactSection } from "./components/ContactSection";
import { Footer } from "./components/Footer";
import { AiAssistantDrawer } from "./components/AiAssistantDrawer";
import { PrintableResumeModal } from "./components/PrintableResumeModal";

export default function App() {
  const [aiDrawerOpen, setAiDrawerOpen] = React.useState(false);
  const [printModalOpen, setPrintModalOpen] = React.useState(false);
  const [activeSection, setActiveSection] = React.useState("overview");

  React.useEffect(() => {
    const handleScroll = () => {
      const sections = ["overview", "achievements", "skills", "projects", "experience", "education", "contact"];
      const scrollPosition = window.scrollY + 200;

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-indigo-500 selection:text-white">
      {/* Sticky Navigation Bar */}
      <Navbar
        onOpenAiChat={() => setAiDrawerOpen(true)}
        onOpenPrintModal={() => setPrintModalOpen(true)}
        activeSection={activeSection}
      />

      {/* Main Content Layout */}
      <main>
        {/* Overview / Hero */}
        <Hero
          onOpenAiChat={() => setAiDrawerOpen(true)}
          onOpenPrintModal={() => setPrintModalOpen(true)}
        />

        {/* High-Impact Key Achievements */}
        <KeyAchievements />

        {/* Core Competencies Skill Matrix */}
        <CoreCompetencies />

        {/* Selected Projects Showcase */}
        <ProjectsShowcase />

        {/* Professional Experience Timeline */}
        <ExperienceTimeline />

        {/* Academic Credentials & Languages */}
        <EducationAndMore />

        {/* Contact Outreach Section */}
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* Interactive AI Chat Assistant Drawer */}
      <AiAssistantDrawer
        isOpen={aiDrawerOpen}
        onClose={() => setAiDrawerOpen(false)}
      />

      {/* Formal Printable Resume Modal */}
      <PrintableResumeModal
        isOpen={printModalOpen}
        onClose={() => setPrintModalOpen(false)}
      />
    </div>
  );
}
