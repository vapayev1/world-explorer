/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import HomeView from "./components/HomeView";
import CountryDetailView from "./components/CountryDetailView";
import FavoritesView from "./components/FavoritesView";
import { useFavorites } from "./hooks/useFavorites";
import { Sun, Moon, Heart, Globe2 } from "lucide-react";

export default function App() {
  // Hash-based simple route states to deep link inside the AI Studio iframe/preview seamlessly
  const [currentRoute, setCurrentRoute] = useState({
    pathname: "#/",
    cca3: ""
  });

  // Dark mode trigger
  const [darkMode, setDarkMode] = useState(() => {
    if (typeof window !== "undefined") {
      const stored = localStorage.getItem("world_explorer_theme");
      if (stored) return stored === "dark";
      return window.matchMedia("(prefers-color-scheme: dark)").matches;
    }
    return false;
  });

  // Read favorites to show dynamic counter in Header
  const { favorites } = useFavorites();

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash || "#/";
      let pathname = "#/";
      let cca3 = "";

      if (hash === "#/favorites" || hash === "#/favorites/") {
        pathname = "#/favorites";
      } else if (hash.startsWith("#/country/")) {
        pathname = "#/country";
        // Extract country code, e.g. #/country/uzb -> uzb
        cca3 = hash.split("#/country/")[1] || "";
        // Clean trailing slashes or queries if any
        if (cca3.includes("/")) {
          cca3 = cca3.split("/")[0];
        }
        if (cca3.includes("?")) {
          cca3 = cca3.split("?")[0];
        }
      }

      setCurrentRoute({ pathname, cca3 });
      window.scrollTo({ top: 0, behavior: "instant" });
    };

    window.addEventListener("hashchange", handleHashChange);
    // Initial parse
    handleHashChange();

    return () => {
      window.removeEventListener("hashchange", handleHashChange);
    };
  }, []);

  // Theme execution
  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add("dark");
      localStorage.setItem("world_explorer_theme", "dark");
    } else {
      root.classList.remove("dark");
      localStorage.setItem("world_explorer_theme", "light");
    }
  }, [darkMode]);

  // Render sub page dynamically
  const renderView = () => {
    switch (currentRoute.pathname) {
      case "#/favorites":
        return <FavoritesView />;
      case "#/country":
        return <CountryDetailView cca3={currentRoute.cca3} />;
      case "#/":
      default:
        return <HomeView />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-100 flex flex-col font-sans transition-colors duration-200">
      {/* Header Container */}
      <header className="sticky top-0 z-50 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between">
          {/* Logo */}
          <a 
            href="#/" 
            id="header-brand-logo"
            className="flex items-center gap-2 hover:opacity-90 transition-opacity"
          >
            <span className="text-xl md:text-2xl font-bold bg-gradient-to-r from-blue-600 to-sky-600 dark:from-blue-400 dark:to-sky-400 bg-clip-text text-transparent flex items-center gap-2 tracking-tight">
              🌍 WorldExplorer
            </span>
          </a>

          {/* Nav Links */}
          <div className="flex items-center gap-4 md:gap-6">
            <nav className="flex items-center gap-1.5 md:gap-3" aria-label="Asosiy navigatsiya">
              <a
                href="#/"
                id="nav-home"
                className={`px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                  currentRoute.pathname === "#/"
                    ? "text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/25"
                    : "text-slate-500 dark:text-slate-450 hover:text-slate-800 dark:hover:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800/60"
                }`}
              >
                Bosh sahifa
              </a>
              <a
                href="#/favorites"
                id="nav-favorites"
                className={`px-3 py-2 text-sm font-medium rounded-lg transition-colors flex items-center gap-1.5 relative ${
                  currentRoute.pathname === "#/favorites"
                    ? "text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/25"
                    : "text-slate-500 dark:text-slate-450 hover:text-slate-800 dark:hover:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800/60"
                }`}
              >
                Sevimlilar
                {favorites.length > 0 && (
                  <span className="inline-flex items-center justify-center min-w-5 h-5 px-1.5 text-[10px] font-bold bg-rose-500 text-white rounded-full transition-all">
                    {favorites.length}
                  </span>
                )}
              </a>
            </nav>

            <span className="h-5 w-[1px] bg-slate-200 dark:bg-slate-800" />

            {/* Dark Mode Switcher Toggle */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              id="theme-toggler-btn"
              aria-label={darkMode ? "Yorug' rejimga o'tish" : "Tungi rejimga o'tish"}
              className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors cursor-pointer"
            >
              {darkMode ? <Sun size={18} /> : <Moon size={18} />}
            </button>
          </div>
        </div>
      </header>

      {/* Main View Area */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 transition-all">
        {renderView()}
      </main>

      {/* Footer Container */}
      <footer className="bg-white dark:bg-slate-900/40 border-t border-slate-200 dark:border-slate-800/80 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-medium text-slate-400 dark:text-slate-500">
          <p id="footer-logo-text">
            © {new Date().getFullYear()} WorldExplorer. Barcha huquqlar himoyalangan.
          </p>
          <p id="footer-credit" className="text-right">
            REST Countries API • Next.js bilan qurilgan
          </p>
        </div>
      </footer>
    </div>
  );
}
