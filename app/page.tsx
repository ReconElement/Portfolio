import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import Contact from "@/components/Contact";
import GlowBackground from "@/components/GlowBackground";
import SteamEngine from "@/components/SteamEngine";
import Footer from "@/components/Footer";
import {
  personalInfo,
  navLinks,
  techStack,
  projects,
  experiences,
} from "@/lib/profile";
import { getContributions } from "@/lib/github-contributions";

export default async function Home() {
  // Fetched once at build time; the heatmap refetches in the browser if this fails.
  const contributions = await getContributions(personalInfo.githubUsername);

  return (
    <>
      <GlowBackground />
      <SteamEngine />
      <div className="relative z-10">
        <Navbar personalInfo={personalInfo} navLinks={navLinks} />
        <main>
          <Hero
            personalInfo={personalInfo}
            techStack={techStack}
            contributions={contributions}
            showContact
          />
          <Experience experiences={experiences} />
          <Projects projects={projects} />
          <Contact personalInfo={personalInfo} />
          <Footer personalInfo={personalInfo} />
        </main>
        <div className="md:h-16" />
      </div>
    </>
  );
}
