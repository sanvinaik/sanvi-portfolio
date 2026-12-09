import { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import ExperienceSection from "./components/ExperienceSection";
import SelectedWork from "./components/SelectedWork";
import OpenSourceSection from "./components/OpenSourceSection";
import TechStackSection from "./components/TechStackSection";
import CpAndNow from "./components/CpAndNow";
import Footer from "./components/Footer";
import ProjectDetail from "./pages/ProjectDetail";
import CommandPalette from "./components/CommandPalette";

function HomePage() {
  return (
    <main>
      <Hero />
      <About />
      <ExperienceSection />
      <SelectedWork />
      <OpenSourceSection />
      <TechStackSection />
      <CpAndNow />
    </main>
  );
}

export default function App() {
  const [theme, setTheme] = useState("light");
  const [paletteOpen, setPaletteOpen] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  const toggleTheme = () =>
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));

  return (
    <BrowserRouter>
      <div className="min-h-screen">
        <Navbar
          theme={theme}
          toggleTheme={toggleTheme}
          onOpenPalette={() => setPaletteOpen(true)}
        />
        <CommandPalette
          open={paletteOpen}
          setOpen={setPaletteOpen}
          toggleTheme={toggleTheme}
        />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/work/:slug" element={<ProjectDetail />} />
        </Routes>
        <Footer />
      </div>
    </BrowserRouter>
  );
}