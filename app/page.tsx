import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Projects from "@/components/Projects";
import Process from "@/components/Process";
import Skills from "@/components/Skills";
import Timeline from "@/components/Timeline";
import Bring from "@/components/Bring";
import Connect from "@/components/Connect";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <About />
      <Projects />
      <Process />
      <Skills />
      <Timeline />
      <Bring />
      <Connect />
      <Footer />
    </main>
  );
}
