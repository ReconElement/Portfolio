import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import Contact from "@/components/Contact";
import GlowBackground from "@/components/GlowBackground";
import BackgroundMachine from "@/components/BackgroundMachine";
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
  const contributions = await getContributions(personalInfo.githubAccounts.map((a) => a.username));

  return (
    <>
      <GlowBackground />
      <BackgroundMachine />
      {/* Frosted haze over the engine behind the content column; fades out at the sides */}
      <div
        aria-hidden="true"
        className="fixed inset-y-0 left-1/2 -translate-x-1/2 w-full max-w-[60rem] z-[5] pointer-events-none bg-[#050505]/45 backdrop-blur-[3px]"
        style={{
          maskImage: "linear-gradient(to right, transparent, black 14%, black 86%, transparent)",
          WebkitMaskImage: "linear-gradient(to right, transparent, black 14%, black 86%, transparent)",
        }}
      />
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
