import React from "react";
import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import About from "./components/About/About";
import Activities from "./components/Activities/Activities";
import Events from "./components/Events/Events";
import Moments from "./components/Moments/Moments";
import Team from "./components/Team/Team";
import Join from "./components/Join/Join";
import Footer from "./components/Footer/Footer";
import Intro from "./components/Intro/Intro";
import Orb from "./components/Orb/Orb";
import useReveal from "./hooks/useReveal";
import useSpotlight from "./hooks/useSpotlight";
import useBackdrop from "./hooks/useBackdrop";
import useMotion from "./hooks/useMotion";
import useTilt from "./hooks/useTilt";

function App() {
  useReveal("home");
  useSpotlight();
  useBackdrop("home");
  useMotion("home");
  useTilt("home");

  return (
    <>
      <Intro />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Activities />
        <Events />
        <Moments />
        <Team />
        <Join />
      </main>
      <Footer />
      <Orb />
    </>
  );
}

export default App;
