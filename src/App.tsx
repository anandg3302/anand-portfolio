import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useMemo, useState } from 'react';
import AboutSection from './components/AboutSection';
import AchievementsSection from './components/AchievementsSection';
import CertificationsSection from './components/CertificationsSection';
import ContactSection from './components/ContactSection';
import EducationSection from './components/EducationSection';
import ExperienceSection from './components/ExperienceSection';
import Footer from './components/Footer';
import HeroSection from './components/HeroSection';
import ProjectsSection from './components/ProjectsSection';
import ResumeSection from './components/ResumeSection';
import ScrollProgress from './components/ScrollProgress';
import SkillsSection from './components/SkillsSection';
import ThemeToggle from './components/ThemeToggle';
import ChatWidget from './components/ChatWidget';
import ParticleBackground from './components/ParticleBackground';
import CodingProfileSection from './components/CodingProfileSection';
import data from './data/content';

function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    if (typeof window === 'undefined') return 'dark';
    return (localStorage.getItem('portfolio-theme') as 'light' | 'dark') ?? 'dark';
  });

  useEffect(() => {
    document.documentElement.classList.toggle('light', theme === 'light');
    localStorage.setItem('portfolio-theme', theme);
  }, [theme]);

  const introText = useMemo(
    () => `Hi, I'm ${data.profile.name}`,
    []
  );

  return (
    <div className="min-h-screen bg-surface text-slate-100 transition-colors duration-500 selection:bg-violet-500 selection:text-slate-900">
      <ScrollProgress />
      <ParticleBackground />
      <div className="relative z-10 mx-auto max-w-7xl px-6 py-6 lg:px-8">
        <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-slate-400">Anand G Portfolio</p>
            <h1 className="mt-2 text-3xl font-semibold text-white sm:text-4xl">Software Developer | AI/ML Enthusiast</h1>
          </div>
          <div className="flex items-center gap-3">
            <ThemeToggle theme={theme} setTheme={setTheme} />
            <a href="#contact" className="rounded-full border border-slate-600 bg-white/5 px-4 py-2 text-sm text-slate-100 transition hover:border-violet-400 hover:bg-violet-500/10">
              Let&apos;s connect
            </a>
          </div>
        </header>

        <main className="space-y-24 py-10">
          <HeroSection introText={introText} />
          <AnimatePresence mode="wait">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
            >
              <AboutSection summary={data.summary} timeline={data.timeline} education={data.education} />
              <SkillsSection skills={data.skills} />
              <ProjectsSection projects={data.projects} />
              <ExperienceSection experiences={data.experience} />
              <EducationSection education={data.education} />
              <CertificationsSection certifications={data.certifications} />
              <AchievementsSection achievements={data.achievements} />
              <CodingProfileSection codingProfiles={data.codingProfiles} />
              <ResumeSection resumeUrl="resume.pdf" />
              <ContactSection contact={data.contact} />
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
      <Footer contact={data.contact} />
      <ChatWidget persona={data.chatPersona} />
    </div>
  );
}

export default App;
