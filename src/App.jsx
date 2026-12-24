import { useCallback, useEffect, useState } from "react";
import AOS from "aos";
import { I18nProvider } from "./i18n.jsx";
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import About from "./components/About.jsx";
import Projects from "./components/Projects.jsx";
import Skills from "./components/Skills.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";
import ScreenshotsModal from "./components/ScreenshotsModal.jsx";
import ContactModal from "./components/ContactModal.jsx";

function useScrollAnimations() {
  useEffect(() => {
    AOS.init({
      duration: 900,
      easing: "ease-out-cubic",
      once: true,
      offset: 60,
      delay: 0,
      disable: window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    });
    const refresh = () => AOS.refresh();
    window.addEventListener("load", refresh);
    return () => window.removeEventListener("load", refresh);
  }, []);
}

export default function App() {
  const [modalOpen, setModalOpen] = useState(false);
  const [galleryProject, setGalleryProject] = useState(null);
  const openModal = useCallback((project, e) => {
    // Safari no enfoca los botones al hacer clic; el modal devuelve el foco aquí al cerrar.
    e.currentTarget.focus();
    setGalleryProject(project);
    setModalOpen(true);
  }, []);
  const closeModal = useCallback(() => setModalOpen(false), []);
  const [contactOpen, setContactOpen] = useState(false);
  const openContact = useCallback((e) => {
    e.preventDefault(); // sin JavaScript, el enlace sigue abriendo el correo
    e.currentTarget.focus();
    setContactOpen(true);
  }, []);
  const closeContact = useCallback(() => setContactOpen(false), []);
  useScrollAnimations();

  return (
    <I18nProvider>
      <Navbar />
      <main className="relative max-w-5xl mx-auto px-6 space-y-32 pt-28 pb-20">
        <Hero onOpenForm={openContact} />
        <About />
        <Projects onOpenScreenshots={openModal} />
        <Skills />
        <Contact onOpenForm={openContact} />
      </main>
      <Footer />
      {/* Fuera de <main>: el transform de AOS rompería su position: fixed */}
      <ScreenshotsModal project={galleryProject} open={modalOpen} onClose={closeModal} />
      <ContactModal open={contactOpen} onClose={closeContact} />
    </I18nProvider>
  );
}
