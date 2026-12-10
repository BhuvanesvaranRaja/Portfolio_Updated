"use client";

import { MotionConfig } from "framer-motion";
import ScrollProgress from "../components/ScrollProgress";
import CustomCursor from "../components/CustomCursor";
import Preloader from "../components/Preloader";
import Header from "../components/Header";
import Home from "../components/Home";
import Experience from "../components/Experience";
import Portfolio from "../components/Portfolio";
import Skills from "../components/Skills";
import About from "../components/About";
import Contact from "../components/Contact";
import Footer from "../components/Footer";

export default function HomePage() {
  return (
    <MotionConfig reducedMotion="user">
      <Preloader />
      <CustomCursor />
      <ScrollProgress />
      <Header />
      <main id="main-content">
        <Home />
        <Experience />
        <Portfolio />
        <Skills />
        <About />
        <Contact />
      </main>
      <Footer />
    </MotionConfig>
  );
}
