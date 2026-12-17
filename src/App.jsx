import { Analytics } from "@vercel/analytics/react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Skills from "./components/Skills";
import About from "./components/About";
import Projects from "./components/Projects";
import Education from "./components/Education";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  return (
    <>
      <a
        href="#main"
        className="btn btn-primary fixed left-[1rem] top-[1rem] z-[70] -translate-y-[6rem] focus:translate-y-0"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main" tabIndex={-1} className="focus:outline-none">
        <Hero />
        <Skills />
        <Projects />
        <About />
        <Education />
        <Contact />
      </main>
      <Footer />
      {import.meta.env.PROD && <Analytics />}
    </>
  );
}
