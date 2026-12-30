import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";
import Cursor from "./components/Cursor";
import DevskPreloader from "./components/DevskPreloader";
import GlobalSectionRail from "./components/GlobalSectionRail";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import ServiceDetail from "./pages/ServiceDetail";

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const id = hash.replace("#", "");
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      // wait a tick for the target route/section to be in the DOM
      const t = setTimeout(() => {
        const el = document.getElementById(id);
        if (el) {
          const header = document.querySelector("header");
          const offset = (header ? header.offsetHeight : 64) + 12;
          const top = el.getBoundingClientRect().top + window.scrollY - offset;
          window.scrollTo({ top: Math.max(0, top), behavior: reduce ? "auto" : "smooth" });
        } else {
          window.scrollTo(0, 0);
        }
      }, 100);
      return () => clearTimeout(t);
    }
    // New page without a hash: jump to top instantly (no smooth queue to fight).
    window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <div className="bg-paper text-ink font-body">
        <div className="grain" />
        <DevskPreloader />
        <Cursor />
        <Navbar />
        <GlobalSectionRail />
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services/:slug" element={<ServiceDetail />} />
        </Routes>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
