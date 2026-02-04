import { useState, useEffect } from "react";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { HomePage } from "./components/HomePage";
import { AboutPage } from "./components/AboutPage";
import { ImpactPage } from "./components/ImpactPage";
import { InvolvedPage } from "./components/InvolvedPage";
import { DonatePage } from "./components/DonatePage";
import { ContactPage } from "./components/ContactPage";
import { GalleryPage } from "./components/GalleryPage";
import { Preloader } from "./components/Preloader";
import { Toaster } from "./components/ui/sonner";

export default function App() {
  const [currentPage, setCurrentPage] = useState("home");
  const [isLoading, setIsLoading] = useState(true);

  // Scroll to top when page changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [currentPage]);

  // Listen for custom navigate events (from future projects CTAs)
  useEffect(() => {
    const handleNavigate = (e: Event) => {
      const customEvent = e as CustomEvent;
      if (customEvent.detail) {
        setCurrentPage(customEvent.detail);
      }
    };

    window.addEventListener('navigate', handleNavigate);
    return () => window.removeEventListener('navigate', handleNavigate);
  }, []);

  const renderPage = () => {
    switch (currentPage) {
      case "home":
        return <HomePage onNavigate={setCurrentPage} />;
      case "about":
        return <AboutPage />;
      case "impact":
      case "work":
      case "ourwork":
        return <ImpactPage />;
      case "involved":
      case "getinvolved":
        return <InvolvedPage onNavigate={setCurrentPage} />;
      case "gallery":
        return <GalleryPage />;
      case "donate":
        return <DonatePage />;
      case "contact":
        return <ContactPage />;
      default:
        return <HomePage onNavigate={setCurrentPage} />;
    }
  };

  if (isLoading) {
    return <Preloader onLoadComplete={() => setIsLoading(false)} />;
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header currentPage={currentPage} onNavigate={setCurrentPage} />
      <main className="flex-1">{renderPage()}</main>
      <Footer onNavigate={setCurrentPage} />
      <Toaster />
    </div>
  );
}
