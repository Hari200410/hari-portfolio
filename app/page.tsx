import Background from "@/components/Background";
import Cursor from "@/components/Cursor";
import ScrollProgress from "@/components/ScrollProgress";

import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import TechStack from "@/components/TechStack";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import Achievements from "@/components/Achievements";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import EngineeringLab from "@/components/EngineeringLab";

export default function Home() {
  return (
    <>
      <Background />
      <Cursor />
      <ScrollProgress />
      <EngineeringLab />
      <Navbar />
      <Hero />
      <About />
      <TechStack />
      <Projects />
      <Experience />
      <Achievements />
      <Contact />
      <Footer />
    </>
  );
}