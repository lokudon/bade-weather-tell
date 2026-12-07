import { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import "./App.css";
export default function App() {
  const [darkMode, setDarkMode] = useState(() => localStorage.getItem("weather_theme") === "dark");
  useEffect(() => {
    localStorage.setItem("weather_theme", darkMode ? "dark" : "light");
    document.body.className = darkMode ? "dark-theme" : "light-theme";
  }, [darkMode]);
  return (
    <BrowserRouter>
      <Navbar darkMode={darkMode} onToggleTheme={() => setDarkMode((d) => !d)} />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}
