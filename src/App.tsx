import { useState } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import ExperienceSection from './components/ExperienceSection';
import ProjectsSection from './components/ProjectsSection';
import ContactFooter from './components/ContactFooter';
import ProjectModal from './components/ProjectModal';
import ResumeModal from './components/ResumeModal';
import { ShowcaseItem } from './data/portfolio';

export default function App() {
  const [selectedProject, setSelectedProject] = useState<ShowcaseItem | null>(null);
  const [resumeOpen, setResumeOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#FAF8F4] text-[#1C1816]">
      <Navbar onOpenResume={() => setResumeOpen(true)} />
      <main>
        <HeroSection />
        <AboutSection />
        <ExperienceSection />
        <ProjectsSection onSelectProject={setSelectedProject} />
      </main>
      <ContactFooter onOpenResume={() => setResumeOpen(true)} />

      <ProjectModal item={selectedProject} onClose={() => setSelectedProject(null)} />
      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </div>
  );
}
